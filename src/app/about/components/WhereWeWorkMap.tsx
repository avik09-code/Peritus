import React, { useEffect, useMemo, useRef, useState } from 'react';
import { geoEqualEarth, geoPath, geoGraticule10, type GeoPermissibleObjects } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import countriesAtlas from 'world-atlas/countries-110m.json';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { WHERE_WE_WORK_COUNTRIES, type ServiceCountryConfig } from '../../../shared/config/countriesConfig';
import { usePrefersReducedMotion } from '../../../shared/hooks/usePrefersReducedMotion';
import { ScrollReveal } from '../../../shared/ui/ScrollReveal';

interface GeoFeature {
  type: 'Feature';
  id?: string | number;
  properties: { name?: string };
  geometry: GeoJSON.Geometry;
}

export const WhereWeWorkMap: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const mapBoxRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedId, setSelectedId] = useState<string>('india');
  const [zoom, setZoom] = useState<number>(1);
  const [arcsDrawn, setArcsDrawn] = useState<boolean>(prefersReducedMotion);
  const [boxWidth, setBoxWidth] = useState<number>(640);

  // Measure container width dynamically and preserve 2:1 aspect ratio
  useEffect(() => {
    const el = mapBoxRef.current;
    if (!el) return;

    const updateSize = () => {
      const measured = Math.round(el.clientWidth || 640);
      if (measured > 120) {
        setBoxWidth(measured);
      }
    };

    updateSize();
    if (typeof ResizeObserver === 'undefined') return;

    const ro = new ResizeObserver(() => updateSize());
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const mapWidth = Math.max(300, boxWidth);
  const mapHeight = Math.max(160, Math.round(mapWidth / 2));

  const selectedCountry: ServiceCountryConfig =
    WHERE_WE_WORK_COUNTRIES.find((c) => c.id === selectedId) ?? WHERE_WE_WORK_COUNTRIES[0];

  const servedIsoSet = useMemo(
    () => new Set(WHERE_WE_WORK_COUNTRIES.map((c) => c.isoNumeric)),
    []
  );

  const isoToCountry = useMemo(
    () => new Map(WHERE_WE_WORK_COUNTRIES.map((c) => [c.isoNumeric, c])),
    []
  );

  const { countryPaths, graticulePath, markerCoords, hubCoords, arcs } = useMemo(() => {
    const topo = countriesAtlas as unknown as Topology<{
      countries: GeometryCollection<{ name?: string }>;
    }>;
    const rawFeatures = feature(topo, topo.objects.countries);
    const features = (
      'features' in rawFeatures ? rawFeatures.features : []
    ) as unknown as GeoFeature[];

    // Exclude Antarctica (ISO 010) for balanced world viewport framing
    const landFeatures = features.filter((f) => String(f.id ?? '').padStart(3, '0') !== '010');

    const projection = geoEqualEarth().fitExtent(
      [
        [8, 8],
        [mapWidth - 8, mapHeight - 8],
      ],
      {
        type: 'FeatureCollection',
        features: landFeatures,
      }
    );

    const pathGen = geoPath(projection);

    const builtCountries = landFeatures.map((f, index) => {
      const iso = String(f.id ?? '').padStart(3, '0');
      return {
        key: `${iso}-${index}`,
        iso,
        name: f.properties?.name ?? 'Territory',
        d: pathGen(f as unknown as GeoPermissibleObjects) ?? '',
        isServed: servedIsoSet.has(iso),
        matchedConfig: isoToCountry.get(iso),
      };
    });

    const graticule = pathGen(geoGraticule10()) ?? '';

    const markers = WHERE_WE_WORK_COUNTRIES.map((country) => {
      const projected = projection([country.longitude, country.latitude]) ?? [0, 0];
      return {
        country,
        x: projected[0],
        y: projected[1],
      };
    });

    const hub = markers.find((m) => m.country.isHub) ?? markers[0];

    const builtArcs = markers
      .filter((m) => m.country.id !== hub.country.id)
      .map((target) => {
        const midX = (hub.x + target.x) / 2;
        const dx = target.x - hub.x;
        const dy = target.y - hub.y;
        const dist = Math.hypot(dx, dy);
        const lift = Math.min(54, Math.max(18, dist * 0.2));
        const ctrlY = Math.min(hub.y, target.y) - lift;
        return {
          id: `${hub.country.id}-${target.country.id}`,
          targetId: target.country.id,
          d: `M ${hub.x.toFixed(1)} ${hub.y.toFixed(1)} Q ${midX.toFixed(1)} ${ctrlY.toFixed(1)} ${target.x.toFixed(1)} ${target.y.toFixed(1)}`,
        };
      });

    return {
      countryPaths: builtCountries,
      graticulePath: graticule,
      markerCoords: markers,
      hubCoords: hub,
      arcs: builtArcs,
    };
  }, [mapWidth, mapHeight, servedIsoSet, isoToCountry]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setArcsDrawn(true);
      return;
    }
    const targetEl = mapBoxRef.current ?? sectionRef.current;
    if (!targetEl || typeof IntersectionObserver === 'undefined') {
      setArcsDrawn(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
            setArcsDrawn(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: [0.2, 0.45], rootMargin: '0px 0px -20px 0px' }
    );
    observer.observe(targetEl);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const activeMarker =
    markerCoords.find((m) => m.country.id === selectedCountry.id) ?? hubCoords;

  const zoomCenterOffset = useMemo(() => {
    if (zoom === 1) return { x: 0, y: 0 };
    const cx = mapWidth / 2;
    const cy = mapHeight / 2;
    return {
      x: cx - activeMarker.x * zoom,
      y: cy - activeMarker.y * zoom,
    };
  }, [zoom, activeMarker, mapWidth, mapHeight]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="where-we-work-heading"
      className="py-10 sm:py-12 bg-[var(--theme-surface)] border-y border-[var(--theme-border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <ScrollReveal
          direction="up"
          variant="appear"
          distance={12}
          duration={0.5}
          className="group flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] pb-4 transition-colors"
        >
          <div>
            <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--theme-purple)] block mb-0.5">
              Global Service Footprint
            </span>
            <h2
              id="where-we-work-heading"
              className="text-xl sm:text-2xl font-medium font-heading text-[var(--theme-text)]"
            >
              Where We Work
            </h2>
          </div>
          <p className="text-xs text-[var(--theme-text-secondary)] max-w-md font-light">
            Our pan-India CA/MBA delivery hub and active international client corridors.
          </p>
        </ScrollReveal>

        {/* Screen-reader semantic jurisdiction summary */}
        <ul className="sr-only">
          {WHERE_WE_WORK_COUNTRIES.map((country) => (
            <li key={country.id}>
              {country.name}: {country.shortSummary} — {country.note}
            </li>
          ))}
        </ul>

        <ScrollReveal direction="up" variant="appear" delay={0.05} distance={14} duration={0.5}>
          <div className="purple-info-box bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl p-4 sm:p-5 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left Half (~50% width): Equal Earth Map + Zoom Controls */}
              <div className="lg:col-span-6 flex flex-col space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--theme-border-subtle)]">
                  <div className="flex flex-wrap items-center gap-3.5 text-[11px] text-[var(--theme-text-secondary)]">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[var(--theme-purple)] ring-2 ring-[var(--theme-purple-soft)]" aria-hidden="true" />
                      <span className="font-medium text-[var(--theme-text)]">Delivery hub</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]" aria-hidden="true" />
                      <span>Active corridors</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
                      disabled={zoom <= 1}
                      aria-label="Zoom out map"
                      className="touch-target-mobile w-8 h-8 rounded border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-purple-border)] hover:text-[var(--theme-purple)] disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.min(2.05, Number((z + 0.35).toFixed(2))))}
                      disabled={zoom >= 2.05}
                      aria-label="Zoom in map"
                      className="touch-target-mobile w-8 h-8 rounded border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-purple-border)] hover:text-[var(--theme-purple)] disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoom(1)}
                      disabled={zoom === 1}
                      aria-label="Reset map zoom"
                      className="touch-target-mobile px-2.5 h-8 rounded border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-purple-border)] hover:text-[var(--theme-purple)] disabled:opacity-40 inline-flex items-center gap-1 text-[11px] font-medium transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                <div
                  ref={mapBoxRef}
                  className="relative flex-1 aspect-[2/1] rounded-lg border border-[var(--theme-border)] bg-[var(--theme-map-ocean)] overflow-hidden flex items-center justify-center"
                >
                  <svg
                    viewBox={`0 0 ${mapWidth} ${mapHeight}`}
                    preserveAspectRatio="xMidYMid meet"
                    role="img"
                    aria-label="Equal Earth world map showing Peritus delivery hub in India and client markets in the United States, Belgium, United Arab Emirates, and South Africa"
                    className="w-full h-full block select-none"
                  >
                    <g
                      style={{
                        transform: `translate(${zoomCenterOffset.x}px, ${zoomCenterOffset.y}px) scale(${zoom})`,
                        transformOrigin: '0 0',
                        transition: prefersReducedMotion
                          ? undefined
                          : 'transform 280ms var(--ease-out)',
                      }}
                    >
                      <path
                        d={graticulePath}
                        fill="none"
                        stroke="var(--theme-map-graticule)"
                        strokeWidth={0.6 / zoom}
                      />

                      {countryPaths.map((c) => {
                        const isSelected = c.matchedConfig?.id === selectedCountry.id;
                        return (
                          <path
                            key={c.key}
                            d={c.d}
                            fill={
                              isSelected
                                ? 'var(--theme-map-country-active)'
                                : c.isServed
                                ? 'var(--theme-map-country-served)'
                                : 'var(--theme-map-land)'
                            }
                            stroke="var(--theme-map-border)"
                            strokeWidth={(isSelected ? 1.15 : 0.65) / zoom}
                            className={
                              c.matchedConfig
                                ? 'cursor-pointer transition-colors duration-150'
                                : 'transition-colors duration-150'
                            }
                            onClick={() => {
                              if (c.matchedConfig) setSelectedId(c.matchedConfig.id);
                            }}
                          />
                        );
                      })}

                      {arcs.map((arc, arcIdx) => {
                        const isHighlighted = arc.targetId === selectedCountry.id;
                        return (
                          <path
                            key={arc.id}
                            d={arc.d}
                            fill="none"
                            stroke={isHighlighted ? 'var(--theme-purple)' : 'var(--theme-map-arc)'}
                            strokeWidth={(isHighlighted ? 2.1 : 1.3) / zoom}
                            strokeLinecap="round"
                            pathLength={1}
                            strokeDasharray="1"
                            strokeDashoffset={arcsDrawn ? 0 : 1}
                            style={{
                              transition: prefersReducedMotion
                                ? undefined
                                : `stroke-dashoffset 900ms var(--ease-out) ${arcIdx * 100}ms, stroke 160ms ease`,
                            }}
                          />
                        );
                      })}

                      {markerCoords.map(({ country, x, y }, markerIdx) => {
                        const isSelected = country.id === selectedCountry.id;
                        const baseRadius = mapWidth >= 500 ? (country.isHub ? 5.8 : 4.6) : 4.2;
                        const r = baseRadius / zoom;

                        return (
                          <g
                            key={country.id}
                            role="button"
                            tabIndex={0}
                            aria-label={`${country.name}: ${country.shortSummary}`}
                            aria-pressed={isSelected}
                            onClick={() => setSelectedId(country.id)}
                            onMouseEnter={() => setSelectedId(country.id)}
                            onFocus={() => setSelectedId(country.id)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setSelectedId(country.id);
                              }
                            }}
                            className="cursor-pointer focus:outline-none"
                            style={{
                              opacity: arcsDrawn ? 1 : 0,
                              transform: arcsDrawn ? 'scale(1)' : 'scale(0.5)',
                              transformOrigin: `${x}px ${y}px`,
                              transition: prefersReducedMotion
                                ? undefined
                                : `opacity 450ms ease ${country.isHub ? 60 : 160 + markerIdx * 80}ms, transform 500ms var(--ease-out) ${country.isHub ? 60 : 160 + markerIdx * 80}ms`,
                            }}
                          >
                            {(country.isHub || isSelected) && arcsDrawn && !prefersReducedMotion && (
                              <circle
                                cx={x}
                                cy={y}
                                r={r * 2.1}
                                fill="var(--theme-purple)"
                                fillOpacity={0.22}
                                className="animate-ping"
                                style={{
                                  transformOrigin: `${x}px ${y}px`,
                                  animationDuration: '2.6s',
                                }}
                              />
                            )}
                            <circle
                              cx={x}
                              cy={y}
                              r={r * 1.55}
                              fill={country.isHub || isSelected ? 'var(--theme-purple)' : '#2563EB'}
                              fillOpacity={0.22}
                            />
                            <circle
                              cx={x}
                              cy={y}
                              r={r}
                              fill={country.isHub || isSelected ? 'var(--theme-purple)' : '#2563EB'}
                              stroke="var(--theme-card)"
                              strokeWidth={1.6 / zoom}
                            />
                          </g>
                        );
                      })}
                    </g>
                  </svg>
                </div>
              </div>

              {/* Right Half (~50% width): 5 Professional Country Boxes beside/under the map */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-2.5">
                <div className="pb-2 border-b border-[var(--theme-border-subtle)] flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--theme-text-muted)]">
                    Markets Served
                  </span>
                  <span className="text-[11px] font-medium text-[var(--theme-purple)]">
                    {WHERE_WE_WORK_COUNTRIES.length} Jurisdictions
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-between gap-2.5">
                  {WHERE_WE_WORK_COUNTRIES.map((country, btnIdx) => {
                    const isSelected = country.id === selectedCountry.id;
                    return (
                      <button
                        key={country.id}
                        type="button"
                        onClick={() => setSelectedId(country.id)}
                        onMouseEnter={() => setSelectedId(country.id)}
                        onFocus={() => setSelectedId(country.id)}
                        aria-pressed={isSelected}
                        style={{
                          opacity: arcsDrawn ? 1 : 0,
                          transform: arcsDrawn ? 'translateX(0)' : 'translateX(10px)',
                          transition: prefersReducedMotion
                            ? undefined
                            : `opacity 450ms ease ${80 + btnIdx * 55}ms, transform 450ms var(--ease-out) ${80 + btnIdx * 55}ms, border-color 160ms ease, background-color 160ms ease`,
                        }}
                        className={`w-full min-h-[48px] flex items-center justify-between gap-4 px-4 py-3 rounded-lg border text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-purple)] transition-colors ${
                          isSelected
                            ? 'bg-[var(--theme-purple-soft)] border-[var(--theme-purple-border)] shadow-xs'
                            : 'bg-[var(--theme-surface)] border-[var(--theme-border)] hover:border-[var(--theme-purple-border)] hover:bg-[var(--theme-purple-soft)]/50'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              country.isHub || isSelected
                                ? 'bg-[var(--theme-purple)]'
                                : 'bg-[#2563EB] dark:bg-[#60A5FA]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="text-sm font-semibold font-heading text-[var(--theme-text)] truncate">
                            {country.name}
                          </span>
                        </div>
                        <span
                          className={`text-xs font-medium shrink-0 ${
                            isSelected
                              ? 'text-[var(--theme-purple)]'
                              : 'text-[var(--theme-text-secondary)]'
                          }`}
                        >
                          {country.shortSummary}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

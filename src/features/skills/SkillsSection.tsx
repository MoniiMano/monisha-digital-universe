"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { skillClusters, skillNodes } from "@/data/skills";
import type { SkillClusterId, SkillNode } from "@/types/portfolio";
import { Reveal, SectionLabel } from "@/components/animations/Reveal";

export function SkillsSection() {
  const [activeCluster, setActiveCluster] = useState<SkillClusterId | "all">("all");
  const [selectedId, setSelectedId] = useState<string>("nextjs");

  const nodeMap = useMemo(() => {
    const map = new Map<string, SkillNode>();
    skillNodes.forEach((n) => map.set(n.id, n));
    return map;
  }, []);

  const selectedNode = nodeMap.get(selectedId) ?? skillNodes[0];

  // Build deduplicated edge list
  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: { from: SkillNode; to: SkillNode; key: string }[] = [];
    skillNodes.forEach((node) => {
      node.connections.forEach((targetId) => {
        const target = nodeMap.get(targetId);
        if (!target) return;
        const key = [node.id, target.id].sort().join("--");
        if (seen.has(key)) return;
        seen.add(key);
        list.push({ from: node, to: target, key });
      });
    });
    return list;
  }, [nodeMap]);

  const clusterAccent = (id: SkillClusterId) =>
    skillClusters.find((c) => c.id === id)?.accent ?? "#f4f4f0";

  const isHighlightedNode = (node: SkillNode) => {
    if (node.id === selectedNode.id) return true;
    if (selectedNode.connections.includes(node.id)) return true;
    if (activeCluster !== "all" && node.cluster === activeCluster) return true;
    return false;
  };

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#06070a] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="04" label="Technology Ecosystem" accent="lime" />
            <h2 className="mt-6 text-[clamp(2.4rem,5.4vw,4.9rem)] font-medium leading-[0.95] tracking-[-0.036em] text-[#f4f4f0]">
              CONNECTED BY{" "}
              <span className="font-serif italic font-normal text-[#c8ff3e]">
                architecture.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-[1.65] text-[#9397a1]">
            No arbitrary percentages or progress bars. Explore how technologies connect
            across the systems I build — select any cluster or node to inspect real usage.
          </p>
        </Reveal>

        {/* Cluster filter pills */}
        <div className="mt-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCluster("all")}
            className={`rounded-full border px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
              activeCluster === "all"
                ? "border-[#c8ff3e] bg-[#c8ff3e] text-[#050507] font-semibold"
                : "border-white/15 text-[#9397a1] hover:border-white/35 hover:text-[#f4f4f0]"
            }`}
          >
            All Nodes ({skillNodes.length})
          </button>
          {skillClusters.map((cluster) => {
            const active = activeCluster === cluster.id;
            return (
              <button
                key={cluster.id}
                type="button"
                onClick={() => {
                  setActiveCluster(cluster.id);
                  const first = skillNodes.find((n) => n.cluster === cluster.id);
                  if (first) setSelectedId(first.id);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "border-white/70 bg-white/10 text-[#f4f4f0]"
                    : "border-white/12 text-[#9397a1] hover:border-white/30 hover:text-[#f4f4f0]"
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: cluster.accent }}
                />
                {cluster.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Main interactive constellation + inspector panel */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Desktop / tablet interactive SVG constellation */}
          <div className="relative hidden overflow-hidden border border-white/12 bg-[#050507] md:block lg:col-span-8">
            <div className="hairline-grid pointer-events-none absolute inset-0 opacity-40" />
            <svg
              viewBox="0 0 1000 560"
              className="relative z-10 h-auto w-full select-none"
              role="img"
              aria-label="Interactive constellation of technologies used by Monisha V."
            >
              {/* Synaptic connections */}
              {edges.map(({ from, to, key }) => {
                const connectsSelected =
                  from.id === selectedNode.id || to.id === selectedNode.id;
                const inActiveCluster =
                  activeCluster !== "all" &&
                  (from.cluster === activeCluster || to.cluster === activeCluster);

                const stroke = connectsSelected
                  ? clusterAccent(selectedNode.cluster)
                  : inActiveCluster
                    ? "rgba(244,244,240,0.28)"
                    : "rgba(255,255,255,0.08)";

                return (
                  <line
                    key={key}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={stroke}
                    strokeWidth={connectsSelected ? 1.6 : 0.9}
                    strokeOpacity={connectsSelected ? 0.85 : 1}
                    style={{ transition: "stroke 0.25s ease, stroke-width 0.25s ease" }}
                  />
                );
              })}

              {/* Interactive nodes */}
              {skillNodes.map((node) => {
                const isSelected = node.id === selectedNode.id;
                const lit = isHighlightedNode(node);
                const radius =
                  node.size === "core" ? 13 : node.size === "major" ? 9.5 : 7;
                const color = clusterAccent(node.cluster);

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setSelectedId(node.id)}
                    onMouseEnter={() => setSelectedId(node.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${node.name}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle
                        r={radius + 10}
                        fill="none"
                        stroke={color}
                        strokeWidth={1}
                        strokeOpacity={0.55}
                        strokeDasharray="3 3"
                      />
                    )}
                    <circle
                      r={radius}
                      fill={isSelected ? color : "#0a0b0f"}
                      stroke={lit ? color : "rgba(255,255,255,0.24)"}
                      strokeWidth={isSelected ? 2 : 1.3}
                      style={{ transition: "all 0.2s ease" }}
                    />
                    <text
                      y={radius + 16}
                      textAnchor="middle"
                      fill={lit ? "#f4f4f0" : "#6c707a"}
                      fontSize={node.size === "core" ? 13 : 11}
                      fontFamily="var(--font-jetbrains-mono), monospace"
                      fontWeight={isSelected ? 600 : 400}
                      style={{ transition: "fill 0.2s ease" }}
                    >
                      {node.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile compact cluster directory */}
          <div className="space-y-4 md:hidden">
            {(activeCluster === "all"
              ? skillClusters
              : skillClusters.filter((c) => c.id === activeCluster)
            ).map((cluster) => (
              <div
                key={cluster.id}
                className="border border-white/10 bg-[#050507] p-4"
              >
                <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em]">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: cluster.accent }}
                  />
                  <span className="text-[#f4f4f0]">{cluster.label}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {skillNodes
                    .filter((n) => n.cluster === cluster.id)
                    .map((node) => (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedId(node.id)}
                        className={`rounded-full border px-3 py-1 font-mono text-[10.5px] transition-colors ${
                          selectedId === node.id
                            ? "border-[#c8ff3e] bg-[#c8ff3e] text-[#050507] font-semibold"
                            : "border-white/15 text-[#c4c8d0]"
                        }`}
                      >
                        {node.name}
                      </button>
                    ))}
                </div>
              </div>
            ))}
          </div>

          {/* Node Context Inspector Panel */}
          <motion.aside
            key={selectedNode.id}
            initial={{ opacity: 0.5, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col justify-between border border-white/12 bg-[#0a0b0f] p-6 md:p-7 lg:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                <span style={{ color: clusterAccent(selectedNode.cluster) }}>
                  {skillClusters.find((c) => c.id === selectedNode.cluster)?.label}
                </span>
                <span className="text-[#5d616b]">Node Inspector</span>
              </div>

              <h3 className="mt-4 text-3xl font-medium tracking-[-0.03em] text-[#f4f4f0]">
                {selectedNode.name}
              </h3>
              <p className="mt-4 text-[14.5px] leading-[1.7] text-[#9397a1]">
                {selectedNode.context}
              </p>

              <div className="mt-7 border-t border-white/10 pt-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5d616b]">
                  Connected Nodes
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedNode.connections.map((connId) => {
                    const target = nodeMap.get(connId);
                    if (!target) return null;
                    return (
                      <button
                        key={connId}
                        type="button"
                        onClick={() => setSelectedId(connId)}
                        className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-[10.5px] text-[#f4f4f0] transition-colors hover:border-[#c8ff3e] hover:text-[#c8ff3e]"
                      >
                        {target.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5d616b]">
                Cluster Overview
              </div>
              <p className="mt-2 text-[13px] leading-[1.55] text-[#9397a1]">
                {skillClusters.find((c) => c.id === selectedNode.cluster)?.description}
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

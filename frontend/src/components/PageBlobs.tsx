/**
 * PageBlobs — ambient background gradient blobs.
 * Drop inside any page wrapper. Uses `fixed` positioning so it stays
 * behind all content regardless of scroll.
 *
 * Usage:
 *   import PageBlobs from "@/components/ui/PageBlobs";
 *   <PageBlobs />
 */

import { colors, styles } from "../pages/Theme";

export default function PageBlobs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Top-left: soft mint */}
      <div style={styles.blob(colors.brand[200], 420, { top: "-96px",   left: "-96px"   }, 0.60)} />
      {/* Bottom-right: turquoise */}
      <div style={styles.blob(colors.brand[100],  360, { bottom: "-64px", right: "-64px"  }, 0.45, 64)} />
      {/* Centre: light teal accent */}
      <div style={styles.blob(colors.brand[300], 220, { top: "40%",     left: "55%"      }, 0.25, 48)} />
    </div>
  );
}
 
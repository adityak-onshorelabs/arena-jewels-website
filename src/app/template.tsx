// Re-mounts on every navigation, so each page enters with a short rise (CSS only;
// the fill mode leaves no transform behind, which keeps fixed and sticky children intact).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}

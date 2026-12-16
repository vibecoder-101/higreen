/** Page change: a forest-green curtain lifts off each new page. CSS only (see globals.css). */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden="true" className="page-curtain" />
      {children}
    </>
  );
}

export default function FormsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`
        #site-navbar,
        #site-footer { display: none !important; }
      `}</style>
      {children}
    </>
  );
}

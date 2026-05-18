
export default function SectionBlock({ title, children }) {
  return (
    <div className="section-block">  
      <div className="section-title">{title}</div>

      <div className="section-content">{children}</div>
    </div>
  );
}

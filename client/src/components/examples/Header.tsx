import Header from "../Header";

export default function HeaderExample() {
  return (
    <div className="bg-background">
      <Header showSearch onSearch={(q) => console.log("Search:", q)} currentQuery="privacy search" />
    </div>
  );
}

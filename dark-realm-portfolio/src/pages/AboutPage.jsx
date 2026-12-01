import MainLayout from "../layouts/MainLayout";
import About from "../components/About";

export default function AboutPage() {
  return (
    <MainLayout>
      <div className="pb-16">
        <About />
      </div>
    </MainLayout>
  );
}
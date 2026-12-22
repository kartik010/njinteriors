import AboutUs from "@/components/ui/aboutUs/aboutUs";
import Hero from "@/components/ui/heroSection/hero";
import Navbar from "@/components/ui/navbar/Navbar";
import Projects from "@/components/ui/projects/projects";
import Services from "@/components/ui/our-services/serivces";
import Getintouch from "@/components/ui/fourm/getintouch";
import Footer from "@/components/ui/footer/footer";
export default function Home() {
  return (
    <main >
        <div style={{ minHeight: "80vh" }}>
          <Navbar/>
          <section id="home"><Hero/></section>
        </div>
        <section id="aboutUs"><AboutUs/></section>
        <section id="projects"><Projects/></section>
        <section id="our-services"><Services/></section>
        <section id="get-in-touch"><Getintouch/></section>
        <Footer/>
    </main>
  );
}

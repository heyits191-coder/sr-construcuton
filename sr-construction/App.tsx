import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Intro } from './components/Intro';
import { Services } from './components/Services';
import { Philosophy } from './components/Philosophy';
import { GridSection } from './components/GridSection';
import { About } from './components/About';
import { ServicesPage } from './components/ServicesPage';
import { Portfolio } from './components/Portfolio';
import { ProjectDetail } from './components/ProjectDetail';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Founder } from './components/Founder';
import { InquiryForm } from './components/InquiryForm';
import { Project } from './types';

type Page = 'home' | 'about' | 'services' | 'portfolio' | 'project-detail' | 'contact';

function App() {
  const [page, setPage] = useState<Page>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  const handleNavigate = (newPage: Page) => {
    if (newPage !== page) {
      setPage(newPage);
      scrollToTop();
    }
  };

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
    handleNavigate('project-detail');
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-black/10 selection:text-black">
      <Navbar onNavigate={handleNavigate} currentPage={page} />
      
      <main>
        {page === 'home' && (
          <>
            <Hero />
            <Intro />
            <Services />
            <GridSection />
            <Philosophy />
            <Founder />
            <InquiryForm />
          </>
        )}
        {page === 'about' && <About />}
        {page === 'services' && <ServicesPage />}
        {page === 'portfolio' && <Portfolio onProjectSelect={handleProjectSelect} />}
        {page === 'project-detail' && selectedProject && (
          <ProjectDetail 
            project={selectedProject} 
            onBack={() => handleNavigate('portfolio')} 
          />
        )}
        {page === 'contact' && <Contact />}
      </main>
      
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
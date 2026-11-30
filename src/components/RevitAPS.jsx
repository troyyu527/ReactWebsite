import React from 'react';
import CSlide from './CSlide';
import '../css/proj_slide.css';
import '../css/photo_style.css';
import { projectDataRevit } from '../projectData';

function RevitAPS() {
  return (
    <div className='page'>
      <header className="section-head">
        <span className="cs-topper">Revit API &amp; Autodesk Platform Services</span>
        <h1 className="cs-title">Revit &amp; APS</h1>
        <p className="cs-text">
          Troy BIM Tools: five Revit 2025 add-ins in C# / .NET 8 and a cloud app on Autodesk Platform Services —
          model checking, parameter round-trips, sheets, dimensions, the same checking engine in the cloud, and an
          offline AI assistant inside Revit. Every tool that changes the model shows a preview first, and its changes can
          be undone.
        </p>
        <p className="cs-text cs-small">
          Screenshots and demo videos were recorded in Revit 2025 on Autodesk&apos;s Snowdon Towers sample models.
          Click the play thumbnail under each gallery for the demo.
        </p>
      </header>
      <div className="projects">
        {projectDataRevit.map((project) => (
          <CSlide key={project.title} project={project} className="proj-revit" />
        ))}
      </div>
    </div>
  )
}

export default RevitAPS

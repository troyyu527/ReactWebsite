import React,{useState} from 'react';
import { posterOf } from "./videoPoster";

export const CSlide = ({ project, className = "" }) => {
	const title = project.title;
	const des = project.des;
	const link = project.link;
	const jobs = project.jobs;
	const img = project.img;
	const video = project.video || [];
	// One selection for both kinds: an image path or a video path.
	const [selected, setSelected] = useState(img[0]);
	const isVideo = video.includes(selected);
  // `proj-cs` widens the image window and shows screenshots whole rather than
  // cropped. It is scoped to this component so the BIM gallery, which reuses
  // these class names through Slide.jsx, keeps its own framing. A page can add
  // its own class (e.g. `proj-revit`) for a different frame ratio.
  return (
		<section className={`proj proj-cs ${className}`.trim()}>
			<div className="proj-photo">
				<div className="photo-container">
					<div className="photo-main">
						{isVideo ? (
							<video key={selected} className="selected-video" controls autoPlay muted playsInline preload="metadata">
								<source src={selected} type="video/mp4" />
							</video>
						) : (
							<div className="selected-main" role="img" aria-label={`${title} screenshot`} style={{backgroundImage:`url('${selected}')`}}></div>
						)}
					</div>
					<div className="photo-album">
						<ul>
							{img.map((path)=>(
								<li key={path}><div className={`thumbnail ${path === selected ? 'img-selected' : ''}`} style={{backgroundImage:`url('${path}')`}} onClick={()=>setSelected(path)}></div></li>
							))}
							{video.map((path,index)=>(
								<li key={path}>
									<div
										className={`thumbnail thumbnail-video ${path === selected ? 'img-selected' : ''}`}
										style={{backgroundImage:`url('${posterOf(path)}')`}}
										onClick={()=>setSelected(path)}
										role="button"
										tabIndex={0}
										onKeyDown={(e)=>{ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(path); } }}
										aria-label={`Play the ${title} demo video${video.length > 1 ? ` ${index + 1}` : ''}`}
										title="Demo video"
									></div>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
			<div className="proj-info">
				<div className="title">
					<h1>{title}{project.status && <span className="cs-status">{project.status}</span>}</h1>
					<div>{des}</div>
					{/* Same links on every card: ENTER for a live app, then the source code on GitHub. */}
					{link ? (
						<a className="cs-enter" href={link} target="_blank" rel="noreferrer noopener">➔ <b>ENTER</b></a>
					) : (
						project.linkNote && <p className="cs-note">{project.linkNote}</p>
					)}
					{project.source && (
						<p className="cs-backup">Source code: <a href={project.source} target="_blank" rel="noreferrer noopener">GitHub ↗</a></p>
					)}
					{project.backup && (
						<p className="cs-backup">Backup: <a href={project.backup.link} target="_blank" rel="noreferrer noopener">{project.backup.label} ↗</a></p>
					)}
				</div>
				<div className="description">
					<ul>
						{jobs.map((item,index)=>(
							<li key={index}>{item}</li>
						))}
					</ul>
				</div>
			</div>
	</section>
  );
};
export default CSlide
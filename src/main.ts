import { Component, Injectable, inject, signal } from '@angular/core';
import { bootstrapApplication, DomSanitizer } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet, TitleStrategy, RouterStateSnapshot, provideRouter, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { pilotProject, sources } from './catalogue';

@Injectable()
class PageTitle extends TitleStrategy {
  private readonly pageTitle = inject(Title);
  override updateTitle(state: RouterStateSnapshot) {
    const label = this.buildTitle(state);
    this.pageTitle.setTitle(label ? label + ' | RUDY Observatory' : 'RUDY Observatory');
  }
}

@Component({
  selector: 'rudy-outputs',
  imports: [RouterLink],
  template: `
    <ul class="output-list">
      @for (output of project.outputs; track output.path; let i = $index) {
        <li>
          <span class="row-index" aria-hidden="true">0{{i+1}}</span>
          <div class="row-copy"><p class="label">{{output.type}}</p><h3><a [routerLink]="output.path">{{output.title}}</a></h3><p>{{output.description}}</p></div>
          <a class="text-link row-link" [routerLink]="output.path">{{output.action}} <span aria-hidden="true">→</span></a>
        </li>
      }
    </ul>`
})
class Outputs { readonly project = pilotProject; }

@Component({
  imports: [RouterLink, Outputs],
  template: `
    <section class="hero" aria-labelledby="home-title">
      <div class="hero-content">
        <p class="label"><span class="status-dot"></span> RMIT Urban Dynamics</p>
        <h1 id="home-title">RUDY<br>Observatory</h1>
        <p class="hero-summary">Datasets, models and visualisations from RMIT’s urban dynamics and digital-twin research.</p>
        <a class="primary" routerLink="/project">Explore the pilot project <span aria-hidden="true">→</span></a>
      </div>
      <figure class="atlas">
        <img src="atlas.svg" width="720" height="515" alt="" fetchpriority="high">
        <figcaption><span>FIG. 01</span> <span>Greater Melbourne · illustration, not data</span></figcaption>
      </figure>
    </section>
    <section class="featured" aria-labelledby="pilot-title">
      <div class="section-title"><p class="label">Project 01</p><h2 id="pilot-title"><a routerLink="/project">Semantic 3D mapping<br>for urban digital twins <span aria-hidden="true">↗</span></a></h2></div>
      <div><p>{{project.summary}}</p><p class="feature-location">{{project.location}}</p></div>
    </section>
    <section class="resources" aria-labelledby="resources-title">
      <div class="section-head"><h2 id="resources-title">Project outputs</h2><span>01 / 02</span></div>
      <rudy-outputs />
    </section>`
})
class Home { readonly project = pilotProject; }

@Component({
  imports: [RouterLink, Outputs],
  template: `
    <p class="crumb"><a routerLink="/">Observatory</a><span aria-hidden="true">/</span> Project</p>
    <section class="page-intro">
      <p class="label">Project 01 · Greater Melbourne</p><h1>{{project.title}}</h1><p>{{project.summary}}</p>
    </section>
    <div class="split">
      <section><h2>Why sports facilities?</h2><p>Community sports grounds are places where people exercise outdoors. The project uses these sites to study exposure to heat, fine-particle pollution (PM₂.₅), and events where the two occur together.</p><p>The Synthesised Environmental Exposure Database (SEED) brings these forms of exposure together for research on planning more climate-resilient facilities.</p><a class="text-link" [href]="sources.project" target="_blank" rel="noopener noreferrer">Read the original project page <span aria-hidden="true">↗</span></a></section>
      <aside class="facts"><dl><dt>Study area</dt><dd>{{project.location}}</dd><dt>Project lead</dt><dd>{{project.lead}}</dd><dt>Visualisation</dt><dd>{{project.mapContributor}}</dd></dl></aside>
    </div>
    <section class="resources"><div class="section-head"><h2>Project outputs</h2><span>01 / 02</span></div><rudy-outputs /></section>`
})
class Project { readonly project = pilotProject; readonly sources = sources; }

@Component({
  imports: [RouterLink],
  template: `
    <p class="crumb"><a routerLink="/">Observatory</a><span aria-hidden="true">/</span><a routerLink="/project">Project 01</a><span aria-hidden="true">/</span> Dataset</p>
    <section class="page-intro"><p class="label">Dataset · Air quality</p><h1>{{project.outputs[0].title}}</h1><p>A fine-particle air pollution dataset covering the Melbourne metropolitan area.</p><a class="primary" [href]="sources.dataset" target="_blank" rel="noopener noreferrer">Access dataset on AURIN <span aria-hidden="true">↗</span></a></section>
    <div class="split">
      <section><h2>Access and reuse</h2><p>AURIN hosts the dataset. Use the catalogue record for download options, access conditions and citation guidance. This portal does not host a copy.</p><p>Check the catalogue or contact the project team before using the data for a new study. This pilot does not verify the observation dates, units, grid resolution or licence.</p><a class="text-link" routerLink="/map">See the companion 3D map <span aria-hidden="true">→</span></a></section>
      <aside class="facts"><dl><dt>Geographic coverage</dt><dd>Melbourne metropolitan area</dd><dt>Dataset lead</dt><dd>{{project.lead}}</dd><dt>Catalogue provider</dt><dd>Australian Urban Research Infrastructure Network</dd></dl></aside>
    </div>`
})
class Dataset { readonly project = pilotProject; readonly sources = sources; }

@Component({
  imports: [RouterLink],
  template: `
    <p class="crumb"><a routerLink="/">Observatory</a><span aria-hidden="true">/</span><a routerLink="/project">Project 01</a><span aria-hidden="true">/</span> Interactive map</p>
    <section class="page-intro"><p class="label">Interactive map · Greater Melbourne</p><h1>{{project.outputs[1].title}}</h1><p>The research team’s Cesium viewer includes layers for sports facilities, heat, air pollution and combined exposure.</p></section>
    <section class="viewer" aria-labelledby="viewer-title">
      <div class="viewer-header"><h2 id="viewer-title">Cesium viewer</h2><a class="text-link" [href]="sources.map" target="_blank" rel="noopener noreferrer">Open in a new tab <span aria-hidden="true">↗</span></a></div>
      @if (loaded()) {
        <iframe [src]="viewerUrl" title="3D Urban Mapping for Regenerative Communities" referrerpolicy="no-referrer"></iframe>
      } @else {
        <div class="viewer-placeholder"><p>The viewer is hosted outside RUDY Observatory and needs a browser with WebGL support.</p><button type="button" class="primary" (click)="loaded.set(true)">Load interactive map <span aria-hidden="true">→</span></button></div>
      }
    </section>
    <p class="map-note">If the embed doesn’t display, use the new-tab link above. For dataset access, <a routerLink="/dataset">see the AURIN record</a>.</p>`
})
class MapPage {
  readonly project = pilotProject;
  readonly sources = sources;
  readonly loaded = signal(false);
  readonly viewerUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(sources.map);
}

@Component({
  imports: [RouterLink],
  template: `
    <p class="crumb"><a routerLink="/">Observatory</a><span aria-hidden="true">/</span> About</p>
    <section class="page-intro"><p class="label">About the Observatory</p><h1>RMIT Urban Dynamics</h1><p>A shared catalogue for datasets, models, simulations and digital-twin applications from RUDY research.</p></section>
    <div class="split">
      <section><h2>About RUDY</h2><p>RUDY is RMIT’s Urban Dynamics research node within the Australian Urban Research Infrastructure Network (AURIN).</p><h2>Contact</h2><p>For team information and enquiries, use the RUDY research website. Direct portal contact details are not yet listed.</p><a class="text-link" [href]="sources.rudy" target="_blank" rel="noopener noreferrer">Visit the RUDY research website <span aria-hidden="true">↗</span></a></section>
      <aside class="facts"><dl><dt>Dataset lead</dt><dd>{{project.lead}}</dd><dt>Map visualisation</dt><dd>{{project.mapContributor}}</dd><dt>Research infrastructure</dt><dd><a [href]="sources.aurin" target="_blank" rel="noopener noreferrer">About AURIN <span aria-hidden="true">↗</span></a></dd></dl></aside>
    </div>`
})
class About { readonly project = pilotProject; readonly sources = sources; }

@Component({
  selector: 'rudy-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <a class="skip-link" href="#main-content" (click)="skip($event)">Skip to content</a>
    <header class="masthead"><div class="wrap mast-inner">
      <a class="brand" routerLink="/"><img src="mark.svg" width="37" height="37" alt=""><span>RUDY <span class="brand-secondary">Observatory</span></span></a>
      <nav aria-label="Main navigation">
        <a routerLink="/project" routerLinkActive="selected" ariaCurrentWhenActive="page">Project</a>
        <a routerLink="/dataset" routerLinkActive="selected" ariaCurrentWhenActive="page">Dataset</a>
        <a routerLink="/map" routerLinkActive="selected" ariaCurrentWhenActive="page">Map</a>
        <a routerLink="/about" routerLinkActive="selected" ariaCurrentWhenActive="page">About</a>
      </nav>
    </div></header>
    <main class="wrap main" id="main-content" tabindex="-1"><router-outlet /></main>
    <footer class="footer"><div class="wrap footer-inner"><div><a routerLink="/">RUDY Observatory</a><p>RMIT Urban Dynamics</p></div><div class="footer-links"><a [href]="sources.rudy" target="_blank" rel="noopener noreferrer">RUDY research <span aria-hidden="true">↗</span></a><a [href]="sources.aurin" target="_blank" rel="noopener noreferrer">AURIN <span aria-hidden="true">↗</span></a><a routerLink="/about">About &amp; contact</a></div></div></footer>`
})
class Shell {
  readonly sources = sources;
  constructor() {
    const router = inject(Router);
    let visited = false;
    router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        if (visited) requestAnimationFrame(() => document.getElementById('main-content')?.focus({preventScroll: true}));
        visited = true;
      }
    });
  }
  skip(event: Event) {
    event.preventDefault();
    const main = document.getElementById('main-content');
    main?.focus();
    main?.scrollIntoView();
  }
}

bootstrapApplication(Shell, { providers: [
  provideRouter([
    { path: '', component: Home, title: 'Home', pathMatch: 'full' },
    { path: 'project', component: Project, title: 'Semantic 3D Mapping' },
    { path: 'dataset', component: Dataset, title: 'PM₂.₅ Dataset' },
    { path: 'map', component: MapPage, title: 'Interactive Map' },
    { path: 'about', component: About, title: 'About & Contact' },
    { path: '**', redirectTo: '' },
  ], withHashLocation(), withInMemoryScrolling({scrollPositionRestoration: 'top'})),
  { provide: TitleStrategy, useClass: PageTitle },
] }).catch(error => console.error(error));

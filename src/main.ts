import { Component, Injectable, inject, signal } from '@angular/core';
import { bootstrapApplication, DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet, TitleStrategy, RouterStateSnapshot, provideRouter, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { carbonDataset, homeDatasets, pilotProject, portal, projects, sources } from './catalogue';

@Injectable()
class PageTitle extends TitleStrategy {
  private readonly pageTitle = inject(Title);
  override updateTitle(state: RouterStateSnapshot) {
    const label = this.buildTitle(state);
    this.pageTitle.setTitle(label ? label + ' | ' + portal.name : portal.name);
  }
}

@Component({
  selector: 'rudy-outputs',
  imports: [RouterLink],
  template: `
    <ul class="output-list">
      @for (output of project.outputs; track output.title) {
        <li>
          <div class="row-copy"><p class="resource-type">{{output.type}}</p><h3>{{output.title}}</h3><p>{{output.description}}</p></div>
          @if (output.path) {
            <a class="text-link row-link" [routerLink]="output.path">{{output.action}} <span aria-hidden="true">→</span></a>
          } @else if (output.href) {
            <a class="text-link row-link" [href]="output.href" target="_blank" rel="noopener noreferrer">{{output.action}} <span aria-hidden="true">↗</span></a>
          } @else {
            <p class="row-status">{{output.action}}</p>
          }
        </li>
      }
    </ul>`
})
class Outputs { readonly project = pilotProject; }

@Component({
  imports: [RouterLink],
  template: `
    <section class="home-intro" aria-labelledby="home-title">
      <h1 id="home-title">{{portal.name}}</h1>
      <p>{{portal.tagline}}</p>
    </section>
    <section class="card-section" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <ul class="card-grid">
        @for (item of projects; track item.id) {
          <li class="info-card">
            @if (item.status === 'available') {
              <h3>{{item.title}}</h3>
            } @else {
              <h3><a [routerLink]="item.path">{{item.title}}</a></h3>
            }
            <p>{{item.summary}}</p>
            <p class="card-lead">Lead: {{item.lead}}</p>
            @if (item.status === 'available') {
              <a class="text-link card-link" [routerLink]="item.path">Read about the project <span aria-hidden="true">→</span></a>
            } @else {
              <p class="card-status">Coming soon</p>
            }
          </li>
        }
      </ul>
    </section>
    <section class="card-section" aria-labelledby="datasets-title">
      <h2 id="datasets-title">Datasets</h2>
      <ul class="card-grid">
        @for (item of datasets; track item.path) {
          <li class="info-card">
            <h3>{{item.title}}</h3>
            <p>{{item.description}}</p>
            <p class="card-lead">Lead: {{item.lead}}</p>
            <a class="text-link card-link" [routerLink]="item.path">{{item.action}} <span aria-hidden="true">→</span></a>
          </li>
        }
      </ul>
    </section>`
})
class Home { readonly portal = portal; readonly projects = projects; readonly datasets = homeDatasets; }

@Component({
  imports: [RouterLink, Outputs],
  template: `
    <p class="crumb"><a routerLink="/">{{portal.name}}</a><span aria-hidden="true">/</span> Projects</p>
    <section class="page-intro">
      <p class="label">Projects · Greater Melbourne</p><h1>{{project.title}}</h1><p>{{project.summary}}</p>
    </section>
    <div class="split">
      <section><h2>Why sports facilities?</h2><p>Community sports grounds are places where people exercise outdoors. The project uses these sites to study exposure to heat, fine-particle pollution (PM₂.₅), and events where the two occur together.</p><p>The Synthesised Environmental Exposure Database (SEED) brings these forms of exposure together for research on planning more climate-resilient facilities.</p><a class="text-link" [href]="sources.project" target="_blank" rel="noopener noreferrer">Read the original project page <span aria-hidden="true">↗</span></a></section>
      <aside class="facts"><dl><dt>Study area</dt><dd>{{project.location}}</dd><dt>Project lead</dt><dd>{{project.lead}}</dd><dt>Visualisation</dt><dd>{{project.mapContributor}}</dd></dl></aside>
    </div>
    <section class="resources"><div class="section-head"><h2>Project outputs</h2></div><rudy-outputs /></section>`
})
class Project { readonly portal = portal; readonly project = pilotProject; readonly sources = sources; }

@Component({
  imports: [RouterLink],
  template: `
    <p class="crumb"><a routerLink="/">{{portal.name}}</a><span aria-hidden="true">/</span> Projects</p>
    <section class="page-intro">
      <p class="label">Projects</p><p class="card-status">Coming soon</p><h1>{{project.title}}</h1><p>{{project.summary}}</p>
      <p>This activity is listed by the RUDY node. It is not yet available in the portal.</p>
      <a class="text-link" [href]="project.source" target="_blank" rel="noopener noreferrer">Read the activity on the RUDY site <span aria-hidden="true">↗</span></a>
    </section>
    <aside class="facts coming-facts"><dl><dt>Lead</dt><dd>{{project.lead}}</dd><dt>Status</dt><dd>Coming soon</dd></dl></aside>`
})
class ComingSoon {
  private readonly route = inject(ActivatedRoute);
  readonly portal = portal;
  readonly project = projects.find(item => item.id === this.route.snapshot.data['projectId'])!;
}

@Component({
  imports: [RouterLink],
  template: `
    <p class="crumb"><a routerLink="/">{{portal.name}}</a><span aria-hidden="true">/</span><a routerLink="/project">Projects</a><span aria-hidden="true">/</span> Dataset</p>
    <section class="page-intro"><p class="label">Dataset · Air quality</p><h1>{{project.outputs[0].title}}</h1><p>A fine-particle air pollution dataset covering the Melbourne metropolitan area.</p><a class="primary" [href]="sources.dataset" target="_blank" rel="noopener noreferrer">Access dataset on AURIN <span aria-hidden="true">↗</span></a></section>
    <div class="split">
      <section><h2>Access and reuse</h2><p>AURIN hosts the dataset. Use the catalogue record for download options, access conditions and citation guidance. This portal does not host a copy.</p><p>Check the catalogue or contact the project team before using the data for a new study. For observation dates, grid resolution, units and licence terms, refer to the catalogue or the project team.</p><a class="text-link" routerLink="/map">See the companion 3D map <span aria-hidden="true">→</span></a></section>
      <aside class="facts"><dl><dt>Geographic coverage</dt><dd>Melbourne metropolitan area</dd><dt>Dataset lead</dt><dd>{{project.lead}}</dd><dt>Catalogue provider</dt><dd>Australian Urban Research Infrastructure Network</dd></dl></aside>
    </div>`
})
class Dataset { readonly portal = portal; readonly project = pilotProject; readonly sources = sources; }

@Component({
  imports: [RouterLink],
  template: `
    <p class="crumb"><a routerLink="/">{{portal.name}}</a><span aria-hidden="true">/</span> Dataset</p>
    <section class="page-intro">
      <p class="label">Dataset · Vegetation carbon</p>
      <h1>{{dataset.title}}</h1>
      <p>{{dataset.summary}}</p>
    </section>
    <section class="access" aria-labelledby="access-title">
      <h2 id="access-title">Access</h2>
      <p>AURIN hosts the files and checks who can download them. This portal does not create accounts, store passwords, or keep a separate copy. Sign in on AURIN the same way you do on their page. After access is granted, the dataset record shows the same files and licence.</p>
      <div class="access-grid">
        <article>
          <h3>Institutional login</h3>
          <p>Australian university users sign in with their existing university account. No separate registration on this portal.</p>
          <a class="primary" [href]="sources.carbon" target="_blank" rel="noopener noreferrer">Continue with your institution <span aria-hidden="true">↗</span></a>
        </article>
        <article>
          <h3>Guest login</h3>
          <p>If you do not have an Australian university email, use an AURIN guest account.</p>
          <a class="primary" [href]="sources.carbon" target="_blank" rel="noopener noreferrer">Continue with a guest account <span aria-hidden="true">↗</span></a>
          <a class="text-link" [href]="sources.guestAccount" target="_blank" rel="noopener noreferrer">Apply for a guest account <span aria-hidden="true">↗</span></a>
        </article>
      </div>
      <p class="access-note">Both sign-in options open the AURIN dataset page, where AURIN starts the login. This portal never asks for your password. If you are already signed in on AURIN, that page shows the same downloads.</p>
    </section>
    <aside class="facts"><dl>
      <dt>Geographic coverage</dt><dd>{{dataset.coverage}}</dd>
      <dt>Year represented</dt><dd>{{dataset.year}}</dd>
      <dt>Dataset lead</dt><dd>{{dataset.lead}}</dd>
      <dt>File formats</dt><dd>{{dataset.formats}}</dd>
      <dt>Licence</dt><dd>{{dataset.licence}}</dd>
      <dt>Attribution</dt><dd>{{dataset.attribution}}</dd>
      <dt>Catalogue provider</dt><dd>Australian Urban Research Infrastructure Network</dd>
    </dl></aside>`
})
class CarbonDataset { readonly portal = portal; readonly dataset = carbonDataset; readonly sources = sources; }

@Component({
  imports: [RouterLink],
  template: `
    <p class="crumb"><a routerLink="/">{{portal.name}}</a><span aria-hidden="true">/</span><a routerLink="/project">Projects</a><span aria-hidden="true">/</span> Interactive map</p>
    <section class="page-intro"><p class="label">Interactive map · Greater Melbourne</p><h1>{{project.outputs[1].title}}</h1><p>The research team’s Cesium viewer includes layers for sports facilities, heat, air pollution and combined exposure.</p></section>
    <section class="viewer" aria-labelledby="viewer-title">
      <div class="viewer-header"><h2 id="viewer-title">Cesium viewer</h2><a class="text-link" [href]="sources.map" target="_blank" rel="noopener noreferrer">Open in a new tab <span aria-hidden="true">↗</span></a></div>
      @if (loaded()) {
        <iframe [src]="viewerUrl" title="3D Urban Mapping for Regenerative Communities" referrerpolicy="no-referrer"></iframe>
      } @else {
        <div class="viewer-placeholder"><p>The viewer is hosted outside {{portal.name}} and needs a browser with WebGL support.</p><button type="button" class="primary" (click)="loaded.set(true)">Load interactive map <span aria-hidden="true">→</span></button></div>
      }
    </section>
    <p class="map-note">If the embed doesn’t display, use the new-tab link above. For dataset access, <a routerLink="/dataset">see the AURIN record</a>.</p>`
})
class MapPage {
  readonly portal = portal;
  readonly project = pilotProject;
  readonly sources = sources;
  readonly loaded = signal(false);
  readonly viewerUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(sources.map);
}

@Component({
  imports: [RouterLink],
  template: `
    <p class="crumb"><a routerLink="/">{{portal.name}}</a><span aria-hidden="true">/</span> About</p>
    <section class="page-intro"><p class="label">About</p><h1>RMIT Urban Dynamics</h1><p>{{portal.name}} is a shared catalogue for datasets, models, simulations and digital-twin applications from RUDY research.</p></section>
    <div class="split">
      <section><h2>About RUDY</h2><p>RUDY is RMIT’s Urban Dynamics research node within the Australian Urban Research Infrastructure Network (AURIN).</p><h2>Contact</h2><p>For team information and enquiries, use the RUDY research website. Direct portal contact details are not yet listed.</p><a class="text-link" [href]="sources.rudy" target="_blank" rel="noopener noreferrer">Visit RUDY site <span aria-hidden="true">↗</span></a></section>
      <aside class="facts"><dl><dt>Portal</dt><dd>A catalogue of RUDY datasets, maps and project outlines</dd><dt>Research node</dt><dd>RMIT Urban Dynamics</dd><dt>Research infrastructure</dt><dd><a [href]="sources.aurin" target="_blank" rel="noopener noreferrer">About AURIN <span aria-hidden="true">↗</span></a></dd></dl></aside>
    </div>`
})
class About { readonly portal = portal; readonly sources = sources; }

@Component({
  selector: 'rudy-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <a class="skip-link" href="#main-content" (click)="skip($event)">Skip to content</a>
    <header class="masthead"><div class="wrap mast-inner">
      <a class="brand" routerLink="/"><img src="rudy-logo.png" width="44" height="44" alt=""><span>RUDY <span class="brand-secondary">Urban Portal</span></span></a>
      <nav aria-label="Main navigation">
        <a routerLink="/" [routerLinkActiveOptions]="{exact: true}" routerLinkActive="selected" ariaCurrentWhenActive="page">Home</a>
        <a routerLink="/about" routerLinkActive="selected" ariaCurrentWhenActive="page">About</a>
        <a [href]="sources.rudy" target="_blank" rel="noopener noreferrer">Visit RUDY site <span aria-hidden="true">↗</span></a>
      </nav>
    </div></header>
    <main class="wrap main" id="main-content" tabindex="-1"><router-outlet /></main>
    <footer class="footer"><div class="wrap footer-inner"><div><a routerLink="/">{{portal.name}}</a><p>RMIT Urban Dynamics</p></div><div class="footer-links"><a [href]="sources.rudy" target="_blank" rel="noopener noreferrer">Visit RUDY site <span aria-hidden="true">↗</span></a><a [href]="sources.aurin" target="_blank" rel="noopener noreferrer">AURIN <span aria-hidden="true">↗</span></a><a routerLink="/about">About &amp; contact</a></div></div></footer>`
})
class Shell {
  readonly portal = portal;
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
    { path: 'projects/transport-emissions-pathway-simulator', component: ComingSoon, title: 'Transport Emissions Pathway Simulator', data: { projectId: 'transport-emissions-pathway-simulator' } },
    { path: 'projects/energy-resilient-building-digital-twin', component: ComingSoon, title: 'Energy-Resilient Building Digital Twin', data: { projectId: 'energy-resilient-building-digital-twin' } },
    { path: 'dataset', component: Dataset, title: 'PM₂.₅ Dataset' },
    { path: 'dataset/sa1-carbon-output-2023', component: CarbonDataset, title: 'SA1 vegetation carbon 2023' },
    { path: 'map', component: MapPage, title: 'Interactive Map' },
    { path: 'about', component: About, title: 'About & Contact' },
    { path: '**', redirectTo: '' },
  ], withHashLocation(), withInMemoryScrolling({scrollPositionRestoration: 'top'})),
  { provide: TitleStrategy, useClass: PageTitle },
] }).catch(error => console.error(error));

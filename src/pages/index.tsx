import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
const courses = [
  {
    "id": "lfcs",
    "name": "Linux Foundation Certified System Administrator",
    "status": "Planned"
  },
  {
    "id": "kcna",
    "name": "Kubernetes and Cloud Native Associate",
    "status": "Initial development planned"
  },
  {
    "id": "kcsa",
    "name": "Kubernetes and Cloud Security Associate",
    "status": "Initial development planned"
  },
  {
    "id": "cka",
    "name": "Certified Kubernetes Administrator",
    "status": "Planned"
  },
  {
    "id": "ckad",
    "name": "Certified Kubernetes Application Developer",
    "status": "Planned"
  },
  {
    "id": "cks",
    "name": "Certified Kubernetes Security Specialist",
    "status": "Planned"
  },
  {
    "id": "ckne",
    "name": "Certified Kubernetes Network Engineer",
    "status": "Planned"
  },
  {
    "id": "pca",
    "name": "Prometheus Certified Associate",
    "status": "Planned"
  },
  {
    "id": "ica",
    "name": "Istio Certified Associate",
    "status": "Planned"
  },
  {
    "id": "cca",
    "name": "Cilium Certified Associate",
    "status": "Planned"
  },
  {
    "id": "capa",
    "name": "Certified Argo Project Associate",
    "status": "Planned"
  },
  {
    "id": "cgoa",
    "name": "Certified GitOps Associate",
    "status": "Planned"
  },
  {
    "id": "cba",
    "name": "Certified Backstage Associate",
    "status": "Planned"
  },
  {
    "id": "otca",
    "name": "OpenTelemetry Certified Associate",
    "status": "Planned"
  },
  {
    "id": "kca",
    "name": "Kyverno Certified Associate",
    "status": "Planned"
  },
  {
    "id": "cnpa",
    "name": "Certified Cloud Native Platform Engineering Associate",
    "status": "Planned"
  },
  {
    "id": "cnpe",
    "name": "Certified Cloud Native Platform Engineer",
    "status": "Planned"
  },
  {
    "id": "kaia",
    "name": "Kubernetes AI Associate",
    "status": "Awaiting official release"
  },
  {
    "id": "ckie",
    "name": "Certified Kubernetes Inference Engineer",
    "status": "Awaiting official release"
  }
];
export default function Home() {return <Layout title="Learn cloud native" description="Independent community learning paths"><header className="learning-hero"><h1>Golden Kubestronaut Learning Path</h1><p>Open-source cloud-native education for everyone.</p><Link className="button button--primary button--lg" to="/docs/introduction">Start learning</Link>{' '}<Link className="button button--secondary button--lg" href="https://github.com/TattooedDevv/Golden-Kubestronaut-Learning-Path/blob/main/CONTRIBUTING.md">Contribute</Link></header><main className="container"><h2>Explore certification paths</h2><p>19 planned paths • Curriculum under development</p><div className="course-grid">{courses.map(c=><Link key={c.id} className="course-card" to={'/docs/certifications/'+c.id+'/'}><strong>{c.id.toUpperCase()}</strong><p>{c.name}</p><small>{c.status}</small></Link>)}</div></main></Layout>;}

import { project, type Point } from './iso'
import type { IconId, ObjectId } from './models'

export interface RoomObject {
  id: ObjectId
  name: string
  /** Where its label sits in the room */
  label: Point
  title: string
  text: string
  to: string
  action: string
  also?: { to: string; action: string }
}

export const roomObjects: RoomObject[] = [
  {
    id: 'telly',
    name: 'Telly',
    label: project(7, 0, 6.7),
    title: 'Containment Online',
    text: 'My browser MMO: a sci-fi world built entirely from voxels, with a server that has the final say on everything.',
    to: '/projects/containment',
    action: 'See the project',
  },
  {
    id: 'server',
    name: 'Server',
    label: project(11.5, 3.5, 0),
    title: 'The homelab server',
    text: 'It runs a Kubernetes cluster, and this website on top of it. The lights on the front show how each app is doing right now.',
    to: '/how-it-works',
    action: 'See how it works',
    also: { to: '/terminal', action: 'Open a terminal' },
  },
  {
    id: 'laptop',
    name: 'Laptop',
    label: project(2.1, 8.4, 0.9),
    title: 'Borderlands 4 Save Editor',
    text: 'Decrypts a Borderlands 4 save, lets you edit it, then packs it back up ready to play.',
    to: '/projects/bl4-editor',
    action: 'See the project',
  },
  {
    id: 'books',
    name: 'Bookshelf',
    label: project(2.35, 0, 3.6),
    title: 'Writing',
    text: 'Notes on Bicep, Azure and running Kubernetes at home.',
    to: '/blog',
    action: 'Browse the posts',
  },
  {
    id: 'ship',
    name: 'The Argo',
    label: project(0.6, 1.6, 7.9),
    title: 'Argo CD GitOps',
    text: 'Git says what should be running and Argo CD makes it so. Every release to this site goes out that way.',
    to: '/projects/argocd-gitops-implementation',
    action: 'See the project',
  },
  {
    id: 'router',
    name: 'Router',
    label: project(8.2, 1.7, 0.55),
    title: 'Cilium and Hubble',
    text: 'Cilium handles networking inside the cluster, and Hubble shows which services are talking to each other.',
    to: '/projects/cilium-cni-with-hubble-ui',
    action: 'See the project',
  },
  {
    id: 'print',
    name: 'Print',
    label: project(11, 0.1, 5.3),
    title: 'This website',
    text: 'Vue 3 and TypeScript on the front, Node behind it, Kubernetes underneath.',
    to: '/projects/portfolio-website',
    action: 'See the project',
  },
  {
    id: 'aiden',
    name: 'Aiden',
    label: project(2.6, 5.4, 5.15),
    title: 'That’s me',
    text: 'I write Bicep for Azure, look after this cluster, and build games and tools for the browser.',
    to: '#contact',
    action: 'Get in touch',
  },
]

const projectIcons: Record<string, IconId> = {
  containment: 'telly',
  'bl4-editor': 'laptop',
  'portfolio-website': 'print',
  'argocd-gitops-implementation': 'ship',
  'cilium-cni-with-hubble-ui': 'router',
}

/** The object that stands for a project. New projects get a crate until they have one. */
export const iconForProject = (slug: string): IconId => projectIcons[slug] ?? 'crate'

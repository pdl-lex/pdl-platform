import { CrossRefTarget } from "./AnnotatedTextData"

export interface TextSegment {
  type: "text"
  text: string
  labels?: string[]
}

interface BaseLinkSegment {
  text: string
  content: TextSegment[]
}

export interface LinkSegment extends BaseLinkSegment {
  type: "link"
  target: string
}

export interface CrossReferenceSegment extends BaseLinkSegment {
  type: "crossref"
  target?: CrossRefTarget | null
  variant?: "arrow" | null
  missing: boolean
}

export interface BibReferenceSegment {
  type: "bibref"
  text: string
  fullReference: DisplaySegment[]
  content: TextSegment[]
}

export type ContainerSegment =
  | CrossReferenceSegment
  | BibReferenceSegment
  | LinkSegment

export type DisplaySegment = TextSegment | ContainerSegment

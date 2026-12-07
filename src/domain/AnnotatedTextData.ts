import { components } from "../api/schema"

type Schemas = components["schemas"]

type AnnotatedTextData = Schemas["AnnotatedTextData"]
export default AnnotatedTextData

export type AnnotationSpan = AnnotatedTextData["annotations"][number]
export type BaseSpan = Pick<AnnotationSpan, "type" | "start" | "end" | "text">

export type TextFormatSpan = Schemas["TextAnnotationSpan"]
export type LinkSpan = Schemas["LinkAnnotationSpan"]
export type CrossRefSpan = Schemas["CrossRefAnnotationSpan"]
export type CrossRefTarget = Schemas["CrossRefTarget"]
export type BibRefSpan = Schemas["BibRefAnnotationSpan"]
export type XmlAttributeSpan = Schemas["XmlAttributeSpan"]

export type ContainerSpan = LinkSpan | CrossRefSpan | BibRefSpan

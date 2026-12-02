import { components } from "../api/schema"

type Schemas = components["schemas"]

export type IndexLetter = Uppercase<string> | "-" | "#"

export type Headword = Schemas["Headword"]
export type Grammar = Schemas["Grammar"]
export type EntryMeta = Schemas["EntryMeta"]
export type Citation = Schemas["Citation"]
export type Sense = Schemas["Sense"]

type Entry = Schemas["Entry"]
export default Entry

export type EntryList = Schemas["EntryList"]
export type KeywordEntryList = Schemas["KeywordList"]

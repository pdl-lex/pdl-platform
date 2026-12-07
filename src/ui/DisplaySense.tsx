import {
  Collapse,
  List,
  Blockquote,
  Text,
  Divider,
  ActionIcon,
  Tooltip,
  Spoiler,
} from "@mantine/core"
import classNames from "classnames"
import React, { JSX } from "react"
import { Citation, Sense } from "../domain/Entry"
import classes from "./DisplaySense.module.sass"
import { useDisclosure } from "@mantine/hooks"
import { IconMessageMinus, IconMessagePlus } from "@tabler/icons-react"
import DisplayAnnotatedText from "./DisplayAnnotatedText"

function Examples({
  examples,
  opened,
}: {
  examples: Citation[]
  opened: boolean
}) {
  return (
    <Collapse in={opened}>
      <Blockquote
        color={"lightgray"}
        radius={"xs"}
        p={"xs"}
        mt={"xs"}
        mb={"lg"}
      >
        {examples.map((example, index) => (
          <React.Fragment key={index}>
            {index > 0 && <Divider my={"xs"} />}
            <DisplayAnnotatedText data={example} />
          </React.Fragment>
        ))}
      </Blockquote>
    </Collapse>
  )
}

function SenseItem({
  sense,
  index,
  showExamples,
  depth,
}: {
  sense: Sense
  index: number
  showExamples: boolean
  depth: number
}) {
  const examples = sense.citations.filter(
    (c) =>
      ["example", "constructed", "attested"].includes(c.type) &&
      c.text &&
      c.text.trim() !== "",
  )
  const [opened, { toggle }] = useDisclosure(showExamples)
  const Icon = opened ? IconMessageMinus : IconMessagePlus

  const ToggleExamplesButton = (
    <Tooltip label={opened ? "Belege verbergen" : "Belege anzeigen"}>
      <ActionIcon variant="transparent" onClick={toggle}>
        <Icon size={".8em"} stroke={1.2} color="var(--lexoterm-gray-color)" />
      </ActionIcon>
    </Tooltip>
  )

  return (
    <List.Item
      key={index}
      className={classNames({
        [classes.numbered_sense_item]: !!sense.label,
      })}
      data-sense-n={`${sense.label}.`}
      fz={"sm"}
    >
      <Text span size={"sm"} className={classes.definition}>
        <DisplayAnnotatedText data={sense.definition} />
        {examples.length > 0 && ToggleExamplesButton}
      </Text>
      {examples.length > 0 && <Examples examples={examples} opened={opened} />}
      {sense.senses.length > 0 && (
        <DisplaySense
          senses={sense.senses}
          showExamples={showExamples}
          depth={depth + 1}
        />
      )}
    </List.Item>
  )
}

export default function DisplaySense({
  senses,
  showExamples = false,
  maxSensesToShow,
  depth = 1,
}: {
  senses: Sense[]
  showExamples?: boolean
  maxSensesToShow?: number
  depth?: number
}): JSX.Element {
  const SenseList = (
    <List
      className={classes.sense_list}
      style={{
        marginLeft: `calc(-0.4em * ${depth})`,
        paddingLeft: `calc(1.6em + 0.5em * ${depth})`,
      }}
    >
      {senses
        ?.filter((sense) => !!sense)
        .map((sense, index) => (
          <SenseItem
            key={index}
            sense={sense}
            index={index}
            showExamples={showExamples}
            depth={depth}
          />
        ))}
    </List>
  )

  return maxSensesToShow && senses.length > maxSensesToShow ? (
    <Spoiler
      maxHeight={320}
      showLabel={`Alle ${senses.length} Bedeutungen anzeigen`}
      hideLabel="Weniger anzeigen"
    >
      {SenseList}
    </Spoiler>
  ) : (
    <>{SenseList}</>
  )
}

import { Box, Heading } from "@radix-ui/themes";
import type { PageBlocksHeading } from "../../tina/__generated__/types";
import { useContext } from "react";
import { LanguageContext } from "../../utils/context/language";
import { tinaField } from "tinacms/dist/react";
import {
  findBreakpointValue,
  findIntlValue,
} from "../../tina/templating/special-fields";
import config from "../../utils/config";
import useBreakpoint from "../../utils/hook/useBreakpoint";

export default function Component(props: PageBlocksHeading) {
  const language = useContext(LanguageContext);
  const text = findIntlValue(language, "text");
  const breakpoint = useBreakpoint();
  const textSize = findBreakpointValue(breakpoint, "textSize");

  const content = (
    <Heading
      className="serif"
      data-tina-field={tinaField(props)}
      size={props.settings?.[textSize] ?? config.layout.headingSize}
      style={{
        whiteSpace: "pre-line",
        color: config.layout.textColor,
      }}
    >
      {props[text] ? props[text] : "Add your text here"}
    </Heading>
  );

  return (
    <Box
      mt={props.settings?.mt ?? "0"}
      mb={props.settings?.mb ?? config.layout.padding}
    >
      {content}
    </Box>
  );
}

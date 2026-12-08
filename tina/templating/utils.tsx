import components from "../components";
import { Box } from "@radix-ui/themes";
import NextImage from "next/image";
import { tinaField } from "tinacms/dist/react";

// Extracts the component name from a typename string
// Examples: "StoryBlocksCall_To_Action" → "Call_To_Action", "PageBlocksCall_To_ActionBlocksHeading" → "Heading"
// Pattern: Everything after the last occurrence of "Blocks"
const findComponentByTypeName = (typeName: string) => {
  // Split by "Blocks" and take the last part
  const parts = typeName.split("Blocks");
  const componentName = parts[parts.length - 1];

  if (!componentName) {
    console.warn(`Could not extract component name from typename ${typeName}`);
    return undefined;
  }
  return componentName;
};

export const renderBlocks = (
  block: any,
  key: number,
  additionalProps?: Record<string, unknown>,
) => {
  if (!block?.__typename) return null;

  const componentName = findComponentByTypeName((block as any).__typename);

  console.log("Rendering NestedImage with props:", block, additionalProps);

  if (componentName === "NestedImage")
    return (
      <Box key={key} data-tina-field={tinaField(block)}>
        <NextImage
          src={block.image ?? "/uploads/placeholders/gradient.jpg"}
          // blurDataURL={props.content?.blurImage ?? undefined}
          // placeholder={props.content?.blurImage ? "blur" : "empty"}
          width={block.width ?? "250"}
          height={block.height ?? "150"}
          fetchPriority="high"
          alt={"Image content"}
          role={"presentation"}
        />
      </Box>
    );

  const Component = components[componentName as any];

  if (!Component) return <p key={key}>{componentName}</p>;

  return <Component key={key} {...block} {...additionalProps} />;
};

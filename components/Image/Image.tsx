import { AspectRatio, Flex, Box, Card } from "@radix-ui/themes";
import NextImage from "next/image";
import { useEffect, useState } from "react";
import { aspectRatioMap } from "../../tina/templating/granular-fields";
import { tinaField } from "tinacms/dist/react";
import type { PageBlocksImage } from "../../tina/__generated__/types";
import useBreakpoint from "../../utils/hook/useBreakpoint";
import { renderBlocks } from "../../tina/templating/utils";
import { findBreakpointValue } from "../../tina/templating/special-fields";
import { LinkWrapper } from "../helpers";
import config from "../../utils/config";

type SlideshowImageLoading = {
  isInSlideshow?: boolean;
  isFirstSlide?: boolean;
  isActiveSlide?: boolean;
  isNextSlide?: boolean;
};

type ImageComponentProps = PageBlocksImage & {
  slideshowImageLoading?: SlideshowImageLoading;
};

export default function Component(props: ImageComponentProps) {
  const breakpoint = useBreakpoint();
  const aspectRatio = findBreakpointValue(breakpoint, "aspectRatio");
  const [screenSize, setScreenSize] = useState({ width: 0, height: 0 });
  const settings = (props.settings as any) ?? {};
  const slideshowImageLoading = props.slideshowImageLoading;
  const isFullsize = props.settings?.[aspectRatio] === "fullsize";

  useEffect(() => {
    const updateScreenSize = () => {
      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateScreenSize();
  }, []);

  const isPriorityImage =
    Boolean(settings.priority) || Boolean(slideshowImageLoading?.isFirstSlide);
  const shouldPreloadUpcomingSlide =
    Boolean(slideshowImageLoading?.isNextSlide) && !isPriorityImage;
  const loadingMode = isPriorityImage
    ? undefined
    : shouldPreloadUpcomingSlide
      ? "eager"
      : "lazy";
  const imageSizes =
    settings.sizes ||
    "(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1200px";
  const aspectRatioContent = (
    <AspectRatio
      data-tina-field={tinaField(props.content ?? props)}
      ratio={
        isFullsize && screenSize.height > 0
          ? screenSize.width / screenSize.height
          : (aspectRatioMap[props.settings?.[aspectRatio]] ?? 16 / 9)
      }
      style={{
        overflow: "hidden",
        borderRadius: config.layout.radiusVar,
        ...(isFullsize && screenSize.width > 0
          ? { width: screenSize.width, height: screenSize.height }
          : {}),
      }}
    >
      <NextImage
        src={
          props.content?.image !== undefined &&
          props.content?.image !== null &&
          props.content?.image !== ""
            ? props.content.image
            : "/uploads/placeholders/gradient.jpg"
        }
        blurDataURL={props.content?.blurImage ?? undefined}
        placeholder={props.content?.blurImage ? "blur" : "empty"}
        fill
        sizes={isFullsize ? "100vw" : imageSizes}
        priority={isPriorityImage}
        loading={loadingMode}
        fetchPriority={
          isPriorityImage || shouldPreloadUpcomingSlide ? "high" : "auto"
        }
        alt={"Image content"}
        role={"presentation"}
        style={{
          maxWidth: "100%",
          objectFit: "cover",
          boxShadow: config.layout.boxShadow,
        }}
      />
      <Flex direction={"column"} justify={"start"}>
        {props.content?.blocks ? (
          <Flex
            align={"center"}
            justify={"center"}
            width={"100vw"}
            height={"100vh"}
          >
            <Box
              p={config.layout.padding}
              maxWidth={{ initial: "100%", md: "400px" }}
              width={"max-content"}
             
            >
              {props.content?.blocks.length > 1 ? (
                <Card variant="ghost" style={{ textAlign: "center" }}>
                  {props.content?.blocks?.map((block, j) => {
                    return renderBlocks(block, j);
                  })}
                </Card>
              ) : (
                props.content?.blocks?.map((block, j) => {
                  return renderBlocks(block, j);
                })
              )}
            </Box>
          </Flex>
        ) : (
          ""
        )}
      </Flex>
    </AspectRatio>
  );

  return (
    <Box
      mt={props.settings?.mt ?? "0"}
      mb={props.settings?.mb ?? config.layout.padding}
    >
      {props.content?.link ? (
        <LinkWrapper link={props.content.link} content={aspectRatioContent} />
      ) : (
        aspectRatioContent
      )}
    </Box>
  );
}

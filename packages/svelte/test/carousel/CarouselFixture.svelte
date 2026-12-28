<script lang="ts">
  import {
    Carousel,
    CarouselContent,
    CarouselIndicator,
    CarouselIndicatorGroup,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    CarouselViewport,
  } from "../../src/../src/carousel/index.js";
</script>

<Carousel aria-label="Featured" appearance="elevated" defaultPage={1}>
  <CarouselViewport>
    <CarouselContent>
      <CarouselItem>Slide 1</CarouselItem>
      <CarouselItem>Slide 2</CarouselItem>
      <CarouselItem>Slide 3</CarouselItem>
    </CarouselContent>
  </CarouselViewport>
  <CarouselPrevious aria-label="Previous slide">Prev</CarouselPrevious>
  <CarouselNext aria-label="Next slide">Next</CarouselNext>
  <CarouselIndicatorGroup aria-label="Choose slide">
    <CarouselIndicator page={1} aria-label="Page 1" />
    <CarouselIndicator page={2} aria-label="Page 2" />
    <CarouselIndicator page={3} aria-label="Page 3" />
  </CarouselIndicatorGroup>
</Carousel>

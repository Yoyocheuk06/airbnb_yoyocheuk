import figma from "@figma/code-connect";
import { Checkbox } from "./Checkbox";

figma.connect(
  Checkbox,
  "https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=209-1419&m=dev",
  {
    props: {
      size: figma.enum("Size", {
        Medium: "medium",
        Small: "small",
      }),
      checked: figma.boolean("Status"),
      description: figma.string("Sub Text"),
    },
    example: ({ size, checked, description }) => (
      <Checkbox size={size} defaultChecked={checked} description={description} label="Shared room" />
    ),
  },
);

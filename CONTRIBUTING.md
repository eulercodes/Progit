# Contributing

Thanks for helping. The project is small on purpose: `index.html` and `templates.js`, no build step.

## Add a role template

Templates live in `templates.js`, one line each:

```
Label|Group|Role|OS|Tools|Stack|Languages|Focus
```

Example:

```
Robotics|Hardware and low level|Robotics Engineer|Ubuntu|RViz, Gazebo, rosbag|ROS 2, Nav2, PX4, OpenCV|C++, Python|Perception, control, simulation
```

Guidelines:

- Use an existing group when one fits. A new group appears automatically in the dropdown.
- Name tools and stacks people in that job actually use. Skip buzzwords.
- Keep each field to a short comma-separated list so it fits on one line of the card. Long values wrap, but short ones look better.
- Avoid emojis and decorative punctuation.

## Change the ASCII engine

The pipeline is in the `ascii()` function in `index.html`: crop, luminance, auto levels, tone curve, sharpen, background removal, ink mapping, vignette, noise cut, edge boost, dithering, character mapping. A new setting needs a slider entry in `SET`, a read inside `ascii()`, and a line in the README tuning section.

## Before you open a pull request

- Open `index.html` in a browser and check both card themes and both site themes.
- Try a portrait photo, a landscape photo and the sample image.
- Check the console for errors.
- If you changed the SVG layout, confirm the stats workflow still updates a downloaded card. It depends on the `id` attributes `age_data`, `repo_data`, `star_data`, `commit_data` and `follower_data`, each with a matching `_dots` element.

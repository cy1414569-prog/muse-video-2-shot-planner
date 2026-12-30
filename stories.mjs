// Title, then beats as [seconds, action, camera, sound, caption].
const stories = [
  ['Night train',
    [3, 'A woman in a saffron coat waits on a rain-slick platform. A headlight grazes the tiles.', 'Low, slow push toward the yellow line.', 'Rain ticking on the canopy.', 'The last train was early.'],
    [4.5, 'The train slips past her. In each lit window the same woman looks back.', 'Track right, keeping her reflection in focus.', 'Wheel clatter rises, then cuts out.', 'I was already on it.'],
    [2.5, 'An empty platform. The saffron coat hangs from a bench.', 'Locked wide shot.', 'One distant whistle.', '']],
  ['Glass & citrus',
    [2, 'A strip of orange peel spirals down beside a green glass bottle on ice.', 'Macro, backlit.', 'A crisp snap.', 'Bitter peel.'],
    [3, 'A bead of condensation races a rising bubble inside the bottle.', 'Follow the droplet down.', 'A soft fizz.', 'Bright finish.'],
    [3, 'A hand lifts the bottle, leaving a perfect wet ring in sunlight.', 'Overhead, still.', 'Ice settles.', '']],
  ['Portrait in clay',
    [4, 'A potter presses her thumb into wet red clay.', 'Tight on hands.', 'Wheel motor.', 'It takes a minute to shape.'],
    [3, 'She leans in, a streak of clay across her cheek.', 'Tilt up to her smile.', 'Slow breath.', ''],
    [4, 'She places a new cup beside a row of imperfect ones.', 'Dolly back.', 'Ceramic taps wood.', 'And years to learn.']],
  ['Folded forest',
    [3, 'A paper seed falls onto a blank notebook.', 'Top-down stop motion.', 'Page rustle.', 'One fold.'],
    [4, 'Green paper trees unfold along the spine.', 'Glide down the crease.', 'Paper crackles.', 'A whole forest.'],
    [2, 'The book closes with a leaf sticking out.', 'Fixed side view.', 'Soft thump.', '']],
  ['Salt flats',
    [4, 'A cyclist crosses a mirror of shallow water at sunrise.', 'Wide lateral tracking.', 'Thin wind.', 'Where does the sky end?'],
    [3, 'The front tire splits the reflection of a pink cloud.', 'Axle-level close-up.', 'Water spits.', ''],
    [5, 'Two wheel trails slowly vanish in the blue.', 'Rise straight up.', 'Wind fades.', 'Right here.']],
  ['Midnight ramen',
    [2, 'Steam fogs a street stall window.', 'Rack focus to a red stool.', 'Passing traffic.', 'Open late.'],
    [3, 'A cook slides a bowl of noodles across the counter.', 'Slide with the bowl.', 'Porcelain scraping.', ''],
    [3, 'A customer parts the steam with chopsticks.', 'Close shot over shoulder.', 'Broth bubbles.', 'Until the last bowl.']],
  ['The relay',
    [2, 'A runner reaches back without looking.', 'Long lens down the track.', 'Footfalls.', 'Trust.'],
    [1.5, 'A chrome baton slips between two sets of fingers.', 'Match speed in profile.', 'Sharp breath.', ''],
    [3, 'The second runner accelerates into late sun.', 'Chase shot, waist high.', 'Crowd swells.', 'Then go.']],
  ['Blue hour studio',
    [3, 'A thin blue line of light crosses a concrete wall.', 'Static, symmetrical.', 'Street hum.', 'Before the city wakes.'],
    [4, 'A designer pulls open a steel shutter to reveal the skyline.', 'Slow backward glide.', 'Metal rolls.', ''],
    [3, 'Sunlight lands on a small architectural model of that skyline.', 'Tilt toward the desk.', 'Pencil scratches.', 'A city in miniature.']],
  ['Signal lost',
    [3, 'A radio dial pulses green in an empty lunar cabin.', 'Extreme close-up.', 'Short static bursts.', 'No reply.'],
    [3, 'A loose screw floats toward a frosted porthole.', 'Follow focus.', 'A mechanical click.', ''],
    [4, 'Across the crater a second green light flashes in sync.', 'Push through the window.', 'Two clear beeps.', 'Until now.']],
  ['First snow',
    [3, 'A single snowflake melts on a red mitten.', 'Macro in soft daylight.', 'Quiet wind.', 'The first one never stays.'],
    [3, 'The mitten turns upward as more flakes land.', 'Pull back slowly.', 'Coat sleeves rustle.', ''],
    [4, 'Two friends leave parallel tracks across a white courtyard.', 'Overhead wide shot.', 'Crunching steps.', 'The rest leave a trace.']]
];

export default stories.map(([title, ...beats]) => ({
  title,
  shots: beats.map(([seconds, action, camera, sound, caption]) =>
    ({ seconds, action, camera, sound, caption }))
}));

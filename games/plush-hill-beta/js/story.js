// The script. A funny survival horror about stuffed animals. The narrator is invented and never named. Produced by Jack Orville Rose Jr
// How it hangs together: Harrow was a toy factory town whose stuffing went wrong. The hill people are its rejects, they are terrifying, and they are your family.
// You are one of the tall ones and nobody has liked to mention it. Tick has been a ghost for four years, since the laundromat. He thought you knew.
export const INTRO = ['The truck died at the washout. You are a stuffed bear, so you opened the hood, saw no stuffing in there at all, and wished it luck.', 'Nobody gave you leave to build here, so you built small. Ten feet by ten. The real estate fellow would call it cozy. The real estate fellow went up the hill to look at the view and has not come down.', 'You came to Plush Hill to be left alone. So did everything else on Plush Hill. That is a lot of things being left alone very close together.', 'This is Tick. He is a black and white dog and he is the brains. Every horror story has one character who says do not go in there. Yours cannot talk. Good luck.'];
export const HUNTER = { title: 'A coffee can on the chopping block', body: 'Inside: a roll of bandage, some matches, coffee, and a small video camera wrapped in a clean sock. There is a note.\n\n“I was looking for an elk and I found you instead. I will not tell anybody. I am also leaving the valley, today, on foot, because something has put buttons in both my boots.\n\nA friend of mine makes films. He says if a stuffed bear is going to be eaten by the woods, he would like it on tape. Just talk to it. It does not talk back. If it talks back, put it in the lake.\n\nThat is a fine dog, in the picture by your door. I did not see him anywhere else. But it is a fine picture.\n\nP.S. Did you know something out here laughs?”' };
export const DIARY = {
  day: [
    [['Spring'], 'The snow is letting go. Something under the ice is gurgling, and it is either spring or my stomach. I made it through the winter. I would like a word with whoever designed it.'],
    [['Spring'], 'Found the first green thing by the creek this morning. I ate it. It was a frog. We are both embarrassed.'],
    [['Summer'], 'It was warm enough tonight to leave the door open. Then something outside said “ooh.” So now the door is shut and I am very warm.'],
    [['Summer'], 'People figure the hard part is winter. In winter the monsters at least have the decency to leave footprints.'],
    [['Autumn'], 'The aspens went yellow all at once, like somebody told them something awful. I asked them what. They would not say.'],
    [['Autumn'], 'Geese going over, heading south, screaming. They have the right idea. I have two paws, one axe and maybe six weeks. I am also screaming, but politely, and indoors.'],
    [['Winter'], 'It quit snowing around noon and the whole place went quiet. Not peaceful quiet. The kind where somebody is trying not to laugh.'],
    [['Winter'], 'Nineteen below by my best guess. I slept in everything I own. Tick slept on top of that. Something slept on top of the roof. I did not go up and ask.'],
    [null, 'I had a whole speech worked out this morning. It had a beginning and a middle. Now there is a little red light on and the only word I can think of is “button.”'],
    [null, 'Paws are bad today. Split right along the seam. I am not complaining. I am a product, and this is a review.'],
    [null, 'I said good morning out loud today and something under the porch said it back. We have agreed not to make it a thing.'],
    [null, 'Work is a mercy. You carry the water, and for a minute you are only a bear carrying water, and not the last plush left in a horror movie.']],
  tick: [
    'He heard it before I did, whatever it was. He looked at the wall. He looked at me. Then he got behind me. That is a professional opinion.',
    'I got him off a fellow at a gas station who said he was a factory second. I said well, that makes two of us, and we shook on it. Tick shook twice.',
    'I talk to him. I know how that sounds. But he looks at you while you do it, and he has never once circled back.',
    'If I am honest he is the reason I get up and light the stove. If I did not, he would not say a word. He would just look at the stove, and then at me, and then at the stove. I would rather be haunted.',
    'Chased a rabbit clear around the lake and came back with nothing, happy as a king. He has the best job in this valley and he has never been good at it.',
    'He got into the jerky. I told him he was fired. He is asleep on my foot right now, so I expect he wants to talk about severance.'],
  them: [
    'There are people I should have called. You put it off a week, and then it is a year, and then you are a bear in the woods explaining yourself to a sock with a camera in it.',
    'I was not easy to live with. I shed. I would say that to their faces now. I would bring a lint roller.',
    'You lose a job and then a house and you think that is the bottom. It is not. The bottom has a gift shop.',
    'I dreamed we were all at a table. Nothing happened in it. Somebody passed the bread. I have had eleven kinds of nightmare up here and that is the one that woke me up hungry.',
    'I do not want anybody feeling sorry for me. I want somebody to know I was here, is all. If they could bring batteries, that would also be good.',
    'If you are watching this, then either I got out or I got eaten. Either way I kept your picture dry. Tick only chewed the one corner.'] };
export const LETTERS = [
  [1, 'To whoever sewed me: I found half an address on my label. The other half came out in the rain. I do not know that I will send this. I only want it on record that my left ear is on crooked, and that I have made my peace with it.'],
  [3, 'To whoever sewed me: I built a house. By myself. The door sticks and I hit my head on it every single time. Was I meant to be this tall? The other bears at work were not this tall. No hurry.'],
  [6, 'To whoever sewed me: somebody keeps hanging meat on my porch. It is very good meat. I have been screaming at them. I am beginning to think I have this the wrong way around.'],
  [9, 'To whoever sewed me: there is a dog now. His name is Tick, because he will not let go of a person. You would like him. He is better made than I am, and I never did read his label.'],
  [13, 'To whoever sewed me: winter is coming and I am as ready for it as a cushion gets. If you ever wondered whether I would hold together, so far, yes. It is good thread. Thank you for the thread.'],
  [17, 'To whoever sewed me: I am still here. That is the letter. I am still here, the ice is going out on the lake, and nobody has eaten me yet. Five stars. Would be stitched again.']];
export const ENDING = ['The road out is clear as far as the washout. There is a mailbox at the county line, if nothing has moved into it.', 'You wrote six letters this year, to half an address. You could walk them out. It is two days there and two days back, and you have not been anywhere since the monsters got interesting.'];
export const CHAPTERS = [
  { t: 'Day One, Unfortunately', d: 'Get through today. Tonight is worse.', g: [['pet', 'Say hello to Tick'], ['feed', 'Feed Tick'], ['drink', 'Drink clean water'], ['stove', 'Light the stove'], ['chop', 'Split firewood at the chopping block']] },
  { t: 'Get Stuffed', d: 'Fill the shelves, fill the dog, fill yourself.', g: [['fishd', 'Catch a fish'], ['trapd', 'Trap a hare, or fish in a basket'], ['bow', 'Make a bow and arrows'], ['build', 'Build something out of your notebook'], ['meat', 'Cook something you caught'], ['pile20', 'Stack 20 firewood on the porch'], ['hunter', 'See who has been in the yard']] },
  { t: 'Winter Is Rude', d: 'Do it now, and the you of January will send a thank-you note.', g: [['camera', 'Talk to the camera'], ['deer', 'Bring down a deer'], ['stew', 'Eat a hot stew or chowder'], ['jerky6', 'Put away 6 dried meat'], ['coat', 'Sew a fur coat'], ['pile50', 'Stack 50 firewood on the porch']] },
  { t: 'Snowed In With Yourself', d: 'Keep the stove lit. Keep the dog fed. Keep your stuffing in.', g: [['winter', 'See winter come in'], ['midwinter', 'Reach the middle of winter'], ['letters3', 'Write three letters']] },
  { t: 'The Big Thaw', d: 'The ice goes out, and everything under it comes up to say hello.', g: [['spring', 'See the ice go out'], ['mail', 'Decide about the letters']] }];
export const DREAD = ['You have not heard a voice all day. Then you hear one. It was you. You both apologize.', 'You set out two cups. One of them has been moved.', 'The clock is very loud. You do not own a clock.', 'A seam somewhere inside you goes “pop.” You sit very still for an hour.', 'You catch yourself listening for a washing machine.', 'You count your stitches. You get a different number. You count again and it goes up.'];
export const TICKLINES = ['Tick leans his whole weight on your leg. It is about four ounces.', 'Tick sighs like he has been working all day. He has been lying on your hat all day.', 'Tick puts his nose under your paw until you do it again. He has trained you beautifully.', 'Tick thumps his tail on the ground twice. That is your allowance.', 'Tick checks your pockets, finds nothing, and forgives you in front of everybody.', 'Tick looks at something right behind you and wags. He will not say what it was.'];

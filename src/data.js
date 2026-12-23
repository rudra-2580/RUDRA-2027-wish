// Edit friends, questions and messages here
const friends = ['You', 'Your Friend', 'Your Brother/Sister', 'Your GF/BF']
export const quiz = [
 ['Who vanishes from the group chat for three days?', 1, 'Replies arrive by pigeon.'],
 ['Who says "5 minutes away" while still in bed?', 0, 'A true time traveller.'],
 ['Who laughs before finishing their own joke?', 3, 'The joke never survives.'],
 ['Who orders nothing, then eats your fries?', 2, 'Guard your plate.'],
 ['Who makes plans at 2 a.m.?', 0, 'Cancelled by 9 a.m.']
].map(([q, answer, why]) => ({ q, answer, why, options: friends }))
export const predictions = {
 'Millionaire Era': ['Your bank balance might stop looking like a phone number.', 'A small idea of yours starts paying.'],
 'Adventure Era': ['New places, new people, stories you will never stop telling.', 'You will say yes to a trip with zero planning.'],
 'Main Character Era': ['Stop waiting for opportunities. Become one.', 'You walk in and the background music is yours.'],
 'Happiness Era': ['Ordinary days start feeling good again.', 'You will laugh until you forget why.'],
 'Friendship Era': ['An old friend returns with better snacks.', 'The group plan finally leaves the chat.'],
 'Lucky Era': ['The last seat will be yours.', 'You guess the right answer and look brilliant.']
}
export const stars = [['Trust', 'Secrets stay safe here.'], ['Laughter', 'The best kind of medicine.'], ['Support', 'You never fall alone.'], ['Memories', 'Our favourite collection.'], ['Togetherness', 'Better, side by side.']]
export const years = { 2023: 'Questionable decisions, excellent stories.', 2024: 'We survived. Somehow.', 2025: 'The year of inside jokes.', 2026: 'Grew a little, laughed a lot.', 2027: 'Your next chapter is waiting.' }
export const hidden = ['YOU MATTER MORE THAN YOU KNOW', 'YOU MADE MY DAYS BRIGHTER']

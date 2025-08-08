let jokes = [
    "I'm on a seafood diet. I see food and I eat it.",
    "Why don't skeletons fight each other? They don't have the guts.",
    "I told my wife she was drawing her eyebrows too high. She looked surprised.",
    "I used to play piano by ear, now I use my hands.",
    "Why don't scientists trust atoms? Because they make up everything.",
    "I asked my dog what's two minus two. He said nothing.",
    "I'm reading a book about anti-gravity. It's impossible to put down.",
    "Did you hear about the cheese factory that exploded? There was nothing left but de-brie.",
    "I would avoid the sushi if I was you. It's a little fishy.",
    "The rotation of the earth really makes my day.",
    "I'm so good at sleeping, I can do it with my eyes closed.",
    "I used to be addicted to the hokey pokey, but I turned myself around.",
    "I accidentally swallowed some food coloring. The doctor says I'm OK but I feel like I've dyed a little inside.",
    "I only know 25 letters of the alphabet. I don't know y.",
    "I used to be a baker, but I couldn't make enough dough.",
    "I don't trust stairs. They're always up to something.",
    "Why don't programmers like nature? It has too many bugs.",
    "I told my computer I needed a break, and now it won't stop sending me vacation ads.",
    "Claustrophobic people are more productive thinking outside the box.",
    "I stayed up all night wondering where the sun went… then it dawned on me."
  ];


function showJokes(){
    let random_number = Math.floor(Math.random() * 20)
    let random_jokes = jokes[random_number]
    document.getElementById("jokeBox").innerHTML = `<h4><i>${random_jokes}</i></h4>`;
}

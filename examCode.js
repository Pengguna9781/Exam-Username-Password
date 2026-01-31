function generate(option){
    switch(option) {
    case '1' :
        newUsername = console.log(`${adjectives[random]} ${nouns[random]}`)
        break
    case '2':
        newPassword = console.log(`${adjectives[random].toUpperCase()}${nouns[random]}${random}${symbols[random]}`)
        break
    default:
        console.warn("Please refresh the page to make the prompt re-appear")
        }s
}

var option = prompt('Input 1 to generate New Username, Input 2 to generate a New Passowrd.')
var random = Math.floor(Math.random() * 9)
var adjectives = ['running', 'working', 'objecting', 'opposing', 'going', 'supporting', ' evolving', 'uniting', 'thinking', 'rallying']
var nouns = ['tools', 'means', 'gear', 'block', 'gold', 'iron', 'diamond', 'powerpoint', 'languange', 'python']
var symbols = ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')']
var newUsername = ' '
var newPassword = ' '

generate(option)






















































        // randomizer = Math.floor(Math.random(0, 5))
        // if (randomizer = 0)
        // newUsername = console.log(`${adjective[Math.floor(Math.random(0, 10))]}${noun[Math.floor(Math.random(0, 10))]}${adjective[Math.floor(Math.random(0, 10))]}${noun[Math.floor(Math.random(0, 10))]}${adjective[Math.floor(Math.random(0, 10))]}${adjective[Math.floor(Math.random(0, 10))]}`)
        // else if (randomizer = 1)
        //     newUsername = console.log((`${noun[Math.floor(Math.random(0, 10))]}${noun[Math.floor(Math.random(0, 10))]}${adjective[Math.floor(Math.random(0, 10))]}${noun[Math.floor(Math.random(0, 10))]}${adjective[Math.floor(Math.random(0, 10))]}${noun[Math.floor(Math.random(0, 10))]}`))
        // else if (randomizer = 2)
        //     newUsername = console.log((`${noun[Math.floor(Math.random(0, 10))]}${adjective[Math.floor(Math.random(0, 10))]}${adjective[Math.floor(Math.random(0, 10))]}${noun[Math.floor(Math.random(0, 10))]}${noun[Math.floor(Math.random(0, 10))]}${noun[Math.floor(Math.random(0, 10))]}`))
        // else if (randomizer = 3)
        //     newUsername = console.log((`${adjective[Math.floor(Math.random(0, 10))]}${adjective[Math.floor(Math.random(0, 10))]}${adjective[Math.floor(Math.random(0, 10))]}${adjective[Math.floor(Math.random(0, 10))]}${adjective[Math.floor(Math.random(0, 10))]}${a[Math.floor(Math.random(0, 10))]}`))
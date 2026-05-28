input.onButtonPressed(Button.A, function () {
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.LoopingInBackground)
    for (let index = 0; index < 10000; index++) {
        basic.showLeds(`
            # # # # #
            # . . . .
            # # # # #
            # . . . #
            # # # # #
            `)
        basic.showLeds(`
            # # # # #
            . . . . #
            . . . . #
            . . . . #
            . . . . #
            `)
    }
})
basic.forever(function () {
	
})

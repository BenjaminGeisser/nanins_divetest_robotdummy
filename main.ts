function sende_Wertepaar_MissionDive (name: string, Wert: number) {
    radio.sendValue(name, Wert)
}
function Zeichne_Blink (x: number, y: number, pulse: number, period: number) {
    if (input.runningTime() % period < pulse) {
        led.plot(x, y)
    }
}
function MissionDive () {
    POS_BUG = SET_BUG
    POS_HECK = SET_HECK
    sende_Wertepaar_MissionDive("POS_BUG", POS_BUG)
    sende_Wertepaar_MissionDive("POS_HECK", POS_HECK)
    basic.pause(10)
}
function zeichne_xy_increase (x: number, y: number, Helligkeit: number) {
    led.plotBrightness(x, y, led.pointBrightness(x, y) + Helligkeit)
}
radio.onReceivedValue(function (name, value) {
    Wertepaar_empfangen_MissionDive(name, value)
})
function Wertepaar_empfangen_MissionDive (name: string, Wert: number) {
    if ("SET_HECK".compare(name) == 0) {
        SET_HECK = Wert
    } else if ("SET_BUG".compare(name) == 0) {
        SET_BUG = Wert
    }
}
function SHOW_AIR_LEVEL_Helligkeit (row: number, num: number, Helligkeit: number) {
    for (let Index = 0; Index <= Math.round(num * 4); Index++) {
        led.plotBrightness(row, Index, Helligkeit)
    }
}
function MissionDive_streamSerial () {
    let SET_ANGLE = 0
    let SET_AIR_LEVEL = 0
    let SET_CHANGE_AIR_LEVEL = 0
    let clear = pins.createBuffer(7)
// Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    clear[0] = 27
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    clear[1] = 91
    // 2
    // 2
    // 2
    // 2
    // 2
    // 2
    // 2
    // 2
    // 2
    // 2
    // 2
    // 2
    // 2
    // 2
    // 2
    // 2
    clear[2] = 50
    // J
    // J
    // J
    // J
    // J
    // J
    // J
    // J
    // J
    // J
    // J
    // J
    // J
    // J
    // J
    // J
    clear[3] = 74
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    // Escape
    clear[4] = 27
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    // [
    clear[5] = 91
    // H
    // H
    // H
    // H
    // H
    // H
    // H
    // H
    // H
    // H
    // H
    // H
    // H
    // H
    // H
    // H
    clear[6] = 72
    serial.writeBuffer(clear)
    serial.writeValue("POS_BUG", POS_BUG)
    serial.writeValue("POS_HECK", POS_HECK)
    serial.writeValue("SET_Change_AIR_LEVEL", SET_CHANGE_AIR_LEVEL)
    serial.writeValue("SET_AIR_LEVEL", SET_AIR_LEVEL)
    serial.writeValue("SET_ANGLE", SET_ANGLE)
    serial.writeValue("SET_BUG", SET_BUG)
    serial.writeValue("SET_HECK", SET_HECK)
    basic.pause(1000)
}
function MissionDive_ShowScreen () {
    basic.clearScreen()
    SHOW_AIR_LEVEL_Helligkeit(0, SET_BUG, 10)
    zeichne_xy_increase(0, Math.round(POS_BUG * 4), 245)
    SHOW_AIR_LEVEL_Helligkeit(4, SET_HECK, 10)
    zeichne_xy_increase(4, Math.round(POS_HECK * 4), 245)
    basic.pause(500)
}
let SET_HECK = 0
let POS_HECK = 0
let SET_BUG = 0
let POS_BUG = 0
let DEBUG = false
radio.setGroup(211)
basic.showIcon(IconNames.Happy)
basic.pause(1000)
if (input.buttonIsPressed(Button.AB)) {
    DEBUG = true
    basic.showIcon(IconNames.No)
} else {
    DEBUG = false
    basic.showIcon(IconNames.Yes)
}
basic.pause(1000)
serial.redirectToUSB()
serial.setBaudRate(BaudRate.BaudRate19200)
serial.setTxBufferSize(128)
basic.forever(function () {
    MissionDive()
})
basic.forever(function () {
    MissionDive_ShowScreen()
})
basic.forever(function () {
    MissionDive_streamSerial()
})

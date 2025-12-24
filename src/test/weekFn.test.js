const { weekFn } = require('../js/main.js')


describe('test weekFn', () => {

  test('перевірка для понеділка', () => {
    expect(weekFn(1)).toBe('Понеділок')
  })

  test('перевірка для вівторка', () => {
    expect(weekFn(2)).toBe('Вівторок')
  })

  test('перевірка для середи', () => {
    expect(weekFn(3)).toBe('Середа')
  })

  test('перевірка для четверга', () => {
    expect(weekFn(4)).toBe('Четвер')
  })

  test('перевірка для п\'ятниці', () => {
    expect(weekFn(5)).toBe('П\'ятниця')
  })

  test('перевірка для суботи', () => {
    expect(weekFn(6)).toBe('Субота')
  })

  test('перевірка для неділі', () => {
    expect(weekFn(7)).toBe('Неділя')
  })

  test('повертає null для некоректних значень', () => {
    expect(weekFn(9)).toBe(null)
    expect(weekFn(1.5)).toBe(null)
    expect(weekFn('2')).toBe(null)
  })

})
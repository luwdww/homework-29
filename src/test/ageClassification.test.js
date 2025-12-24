const { ageClassification } = require('../js/main.js')

describe('test ageClassification', () => {

  test('повертає null для відʼємних значень і 0', () => {
    expect(ageClassification(-1)).toBe(null)
    expect(ageClassification(0)).toBe(null)
  })

  test('повертає "Дитинство" для віку від 1 до 24', () => {
    expect(ageClassification(1)).toBe('Дитинство')
    expect(ageClassification(24)).toBe('Дитинство')
  })

  test('повертає "Молодість" для віку від 24.01 до 44', () => {
    expect(ageClassification(24.01)).toBe('Молодість')
    expect(ageClassification(44)).toBe('Молодість')
  })

  test('повертає "Зрілість" для віку від 44.01 до 65', () => {
    expect(ageClassification(44.01)).toBe('Зрілість')
    expect(ageClassification(65)).toBe('Зрілість')
  })

  test('повертає "Старість" для віку від 65.01 до 75', () => {
    expect(ageClassification(65.01)).toBe('Старість')
    expect(ageClassification(75)).toBe('Старість')
  })

  test('повертає "Довголіття" для віку від 75.01 до 90', () => {
    expect(ageClassification(75.01)).toBe('Довголіття')
    expect(ageClassification(90)).toBe('Довголіття')
  })

  test('повертає "Рекорд" для віку від 90.01 до 122', () => {
    expect(ageClassification(90.01)).toBe('Рекорд')
    expect(ageClassification(122)).toBe('Рекорд')
  })

  test('повертає "Довголіття" для віку від 122.01', () => {
    expect(ageClassification(122.01)).toBe(null)
  })
})
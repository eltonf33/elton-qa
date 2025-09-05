import { faker } from '@faker-js/faker'

export function gerarUsuarioFake() {
  // CPF numérico puro
  const cpfNumerico = faker.number.int({ min: 10000000000, max: 99999999999 }).toString().padStart(11, '0')
  const cpfFormatado = cpfNumerico.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')

  // Celular com máscara (11 dígitos → (99) 99999-9999)
  const celularNumerico = faker.number.int({ min: 10000000000, max: 99999999999 }).toString().padStart(11, '0')
  const celularFormatado = celularNumerico.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')

  // Data de nascimento formatada
  const data = faker.date.birthdate({ min: 18, max: 60, mode: 'age' })
  const dataNascimento = data.toLocaleDateString('pt-BR', { timeZone: 'UTC' }) // já sai no formato dd/mm/yyyy

  return {
    nome: faker.person.fullName(),
    cpf: cpfFormatado,
    celular: celularFormatado,
    dataNascimento
  }
}
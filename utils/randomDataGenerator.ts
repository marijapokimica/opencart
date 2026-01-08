import { faker } from '@faker-js/faker'


export class RandomDataUtils {

    static getFirstName() {
        return faker.person.firstName();
    }

    static getLastName() {
        return faker.person.lastName();
    }

    static getFullName() {
        return faker.person.fullName();
    }

    static getEmail() {
        return faker.internet.email();
    }

    static getPhonenumber() {
        return faker.phone.number();
    }

    static getRandomPassword(length: number = 10): string {
        return faker.internet.password({ length });
    }
    static getRandomAlphanumeric(length: number): string {
        return faker.string.alphanumeric(length);
    }

    static getRandomUUID(): string {
        return faker.string.uuid();
    }

    static getStreet(){
        return faker.location.street();
    }

      static getCountry(){
        return faker.location.country();
    }
}
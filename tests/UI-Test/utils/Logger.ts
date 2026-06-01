export class Logger {

    static green(message: string) {
        console.log('\x1b[1;92m%s\x1b[0m', message);
    }

    static red(message: string) {
        console.log('\x1b[1;91m%s\x1b[0m', message);
    }

    static yellow(message: string) {
        console.log('\x1b[1;93m%s\x1b[0m', message);
    }
}
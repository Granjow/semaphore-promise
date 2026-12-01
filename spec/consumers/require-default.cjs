// CommonJS consumer: `require` returns the class itself (as documented in the README)
const Semaphore = require( '../..' );
const semaphore = new Semaphore();
semaphore.acquire().then( ( release ) => release() );

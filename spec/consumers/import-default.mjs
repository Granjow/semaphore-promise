// ES module consumer: default import
import Semaphore from '../../dist/src/index.js';
const semaphore = new Semaphore();
const release = await semaphore.acquire();
release();

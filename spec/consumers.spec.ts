import { execFileSync } from 'child_process';
import * as path from 'path';

/**
 * Runs plain .cjs/.mjs consumer scripts in a separate Node process against the built package,
 * so module interop is Node's own and not Jest's or TypeScript's.
 */
const consumersDir = path.resolve( __dirname, '..', '..', 'spec', 'consumers' );

describe( 'Node.js consumers of the built package', () => {

    it.each( [
        'require-default.cjs',
        'require-named.cjs',
        'import-default.mjs',
        'import-named.mjs',
    ] )( '%s can construct a Semaphore', ( file ) => {
        expect( () => execFileSync( process.execPath, [ path.join( consumersDir, file ) ], { stdio: 'pipe' } ) ).not.toThrow();
    } );

} );

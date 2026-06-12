import { test as base } from 'playwright-bdd';
import PomManager from '../pages/PomManager';
import BasePagemanager from '../pagesVersionOne/BasePageManager';

/**
 * This fixture will setup the @beforeEach used in the tests.
 * @afterEach is not needed as it is hanled by cucumber
 */
export const test = base.extend({
    pomManager: async ({ page }, use) => {
        await use(new PomManager(page));
    },
    basePageManager:async({page}, use)=>{
        await use (new BasePagemanager(page));
    },
});
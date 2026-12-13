// this is a skeleton test for mobilewright (see https://github.com/mobile-next/mobilewright/blob/main/README.md)
// for documentation see: https://mobilewright.dev/docs/
// for agent skill see: https://github.com/mobile-next/mobilewright-skill
import { test, expect } from '@mobilewright/test';

test('app launches and shows productlist', async ({ screen, device }) => {
  await expect(screen.getByText('Products')).toBeVisible();
});

test('click on the hamburger meanu and login' , async({screen}) =>{

    await screen.getByLabel('View menu').tap();
    await screen.getByRole('text', { name: 'Login Menu Item' }).tap();
    await screen.getByTestId('com.saucelabs.mydemoapp.android:id/nameET').fill('bod@example.com')
    await screen.getByTestId('com.saucelabs.mydemoapp.android:id/passwordET').fill('10203040');
    await screen.getByTestId('com.saucelabs.mydemoapp.android:id/loginBtn').tap();
})

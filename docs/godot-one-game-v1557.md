# v1557 — one game, redesigned Ash City in place

Eron: forget the engine talk; combine it with the game. When he signs
into his account, the changed things must show. No separate sample, no
extra button, no city apart from the game.

- Main address: unified load, then login with the same account, hero
  and server save, straight into the game with the redesigned Ash City
  and the rest of the previous content in place.
- Removed the "بقیهٔ بازی" button from the city and the
  "بازگشت به شهر خاکستر" button from the rest of the game.
- Natural travel only: walking through the north gate continues
  outside the city, south/west/east gates to Grainfield/Rootwood/
  Ironhollow, and into a building door into that building's interior.
  Each transition first writes the exact place (pscene/px/py/pbuilding)
  into the same server save and the same local copy, so re-entry
  continues exactly there without signing out or getting stuck.
- If the saved place is not Ash City, entry continues exactly there;
  whenever play returns to Ash City in the rest of the game, it
  continues automatically in the redesigned city.
- Disposable server proof: signup 200, create hero 200, save outside
  200 + reload outside/10240/7600 coins 100, save interior market 200
  + reload in/market, save city 200 + reload city, relogin 200, same
  hero Disp1557 level 1. Eron's hero untouched, no new SQL, no tick.
- Link: https://etranom.pages.dev/?v=1557

/* Work at Greater Goods, written once and shown in both the game panel and the reading page. */
document.getElementById('jobs').innerHTML=[
['Weight Gurus (ME App)','A single health reading means little on its own.','Bluetooth pairing, live readings, trend charts and a dashboard of cards you can rearrange.','People can follow their health over time.','Swift, SwiftUI, UIKit, Core Data, BLE'],
['Sage Kettle','Nobody wants to install an app to boil water.','An App Clip that opens from an NFC tag, plus the full iOS screens.','You reach the controls without a full install.','Swift, SwiftUI, App Clips, NFC'],
['Sage Nutrition','Looking up food and typing in weights is slow.','Ingredient search, live weights from a Bluetooth scale, and the APIs behind them.','Weighing food and reading its nutrition happen in one place.','Swift, SwiftUI, BLE, REST APIs'],
['Kettle on Alexa','With your hands full, a phone is the wrong remote.','Echo Show screens for temperature, presets and schedules.','You can control the kettle by voice or touch.','TypeScript, Alexa Skills Kit, APL'],
['Device displays','A tiny screen has to explain readings clearly.','Reusable LVGL screens, and checks that catch invalid readings.','People see a clear message, not a confusing number.','C, ESP32, LVGL'],
['Device test app','When a device won\'t connect, it\'s hard to tell which side failed.','A tool to find, connect, authenticate and read Bluetooth devices.','Engineers can check a device before release.','Swift, SwiftUI, Core Data, BLE'],
['Mobile test automation','Repeating the same checks by hand on two platforms takes too long.','Automated tests for key flows on real iOS and Android devices.','The same checks run the same way every time.','TypeScript, Jest'],
['Angular web app','Inconsistent screens are harder to use and maintain.','Responsive workflow screens and shared components.','Modules look and behave alike.','Angular, TypeScript']
].map(j=>`<details><summary>${j[0]}</summary><dl class="star"><dt>Problem</dt><dd>${j[1]}</dd><dt>Built</dt><dd>${j[2]}</dd><dt>Result</dt><dd>${j[3]}</dd><dt>Made with</dt><dd>${j[4]}</dd></dl></details>`).join('');
document.body.classList.add('wait');
{ const page=document.getElementById('page'), show=()=>page.showModal();
  document.getElementById('read').onclick=show; document.getElementById('read2').onclick=show; document.getElementById('back').onclick=()=>page.close();
  document.addEventListener('click',async e=>{ const b=e.target.closest('[data-copy]'); if(!b) return; try{ await navigator.clipboard.writeText('lakshmipriya.anbu07@gmail.com'); b.textContent='Copied' }catch{ b.textContent='Select the address to copy it' } setTimeout(()=>b.textContent='Copy email',2000) });
  /* If the 3D library cannot load, the reading page opens so nothing is lost. */
  window.addEventListener('error',e=>{ if(!window.ready&&!page.open) show() },true); }

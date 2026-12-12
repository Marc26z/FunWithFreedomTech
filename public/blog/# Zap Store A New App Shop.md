# Zap Store A New App Shop

The Zap store is a place to find free and open source apps for phones with the [Android Open Source Project]()https://source.android.com/) operating. As Richard Stallmen once said, "free as in freedom, not free as in free beer." There is no way to charge for apps that I am aware of, but it is possible to send tips to the app makers over the lighting network. You probably won't make a "millino bucks," as that drunk dude that mispelled hold once said, but it's a fascinating concept. You can earn sats and spend sats on the Zapstore. Nobody needs to give anyone their bank account or credit card number. Money is transferred over the lightning network.That means people can earn zaps for their apps. Zaps are tips over the Internet. 

If your technical, you can [read about zaps here](https://github.com/nostr-protocol/nips/blob/master/57.md). If you're not technical, **zaps are basically tips with cash money on the Internet**. This means publishing apps on Zapstore is basically busking for bitcoin like Gigi describes in [Dear Netizen](https://dergigi.com/dear-netizen/). App developers on Zapstore are like people doing magic tricks and passing the hat to get paid. Anyone is free to use the apps and pay as much or as little as they want for them. There is no subscription model but you could zap an app every month if you wanted.

This creates a way to curate apps that does not require advertiement. Maybe that is not quite right. Maybe it is something more akin to the concept of "word-of-mouth" advertisement. You discover apps from testemonials or sing apps from people you have known online for a long time or maybe even people you have met in real life.


## Web of Trust
What about security? Well, if you just download rando apps from rando people, it's probably going to suck to be you. The good thing about the zapstore is that it allows developers to sign apps. That means only the person who has the secret key to publish under the public key can publish the app to the zap store. Practice safe nsecs and keep your key safe by not entering it into the form of some random app. I have read Gigi for years. He said he used to be an Android App Developer in [this blog post](https://primal.net/dergigi/grug-speak-grug-outside-grug-happy) Now he publishes apps on Zapstore. His Zapstore profile is here:


https://zapstore.dev/profile/npub1dergggklka99wwrs92yz8wdjs952h2ux2ha2ed598ngwu9w7a6fsh9xzpc

The long string of letters at the end is his signature. Only the person with the key to that npub can publish using that public key. This means we can use it to know who published the app. The app might have been made by a clanker, it was published by someone who used to make apps by hand. I've never had the pleasure of meeting Gigi in real life. I've never seen his face because he wears a mask. I've read his book and followed him on Twitter and now nostr for years. He also made a really awesome reading app named [Boris](https://zapstore.dev/apps/org.dergigi.boris) Most Bitcoiners seem to like listening to podcasts more than they read. Boris will read articles outloaud with TTS. We might as well say it turns written articles into podcasts. 

Gigi is within my web of trust. He has built a reputation over the years that makes me almost certain Boris does not have any malicious code. I can't be 100% sure, because that is not possible. **I can be pretty sure I am safer downloading a app made by Gigi than by some random digital hooker**.

### Verify The Zapstore APK To Begin Building Your Web Of Trust

Users don't need to give there email to anyone. If app doesn't have your email, they can't send you spam or collect marketing data from it. You don't need to sign into the Google Play Store just to download a [note app](https://zapstore.dev/apps/com.marc26z.nip44notes). You just need to Use the [Zap store](https://zapstore.dev/). It helps to verify the software is legit by hashing the apk.

If you're technical, follow this guider, but keep in mind the sha256 hash will look different with a new version. Find the updated version at zapstore.dev. If you have a Mac or Linux, you can enter the comands into the terminal. [If you use Windows, you will need WSL](https://learn.microsoft.com/en-us/windows/wsl/install).

If the hashes match, then the software should be safe. Nothing is for certain of course, but this reduces the attack surface. Once it is installed you can browse the Zapstore. Then find apps you are interested in. HAs anyone else tried it? If not, I like to see if the person who posted the app is active on nostr. Peer Loom is somewhat active on nostr so I was willing to take a chance on [Pear Office](https://zapstore.dev/apps/com.pearoffice). I have scanned it with Malware Bytes and it is clean. I also can see that the latest release is a Claimed App, Has No Google services and a Source available MIT Licence. 

They also have recomendations. If you want to watch short videos check out [Streams and Shorts](https://zapstore.dev/stacks/npub1gnwq4vrqvsmvz3z56lk0xkqm0d83kjy90lvc2xyk5p7u72mjk2asthdn3y/streams-shorts) If you prefer the kind 1 experience, check out [Social Media](https://zapstore.dev/stacks/npub1gnwq4vrqvsmvz3z56lk0xkqm0d83kjy90lvc2xyk5p7u72mjk2asthdn3y/twitter-alternatives). Most people don't seem to like the kind 1 clients, but maybe you're into [bitcoin wallets](https://zapstore.dev/stacks/npub1gnwq4vrqvsmvz3z56lk0xkqm0d83kjy90lvc2xyk5p7u72mjk2asthdn3y/bitcoin-wallets) or [YouTube alternatives](https://zapstore.dev/stacks/npub1gnwq4vrqvsmvz3z56lk0xkqm0d83kjy90lvc2xyk5p7u72mjk2asthdn3y/youtube-alternatives).

#### Easy To Upload Your Own Apps
Maybe all the apps suck. That's okay because you can vibe code your own app. Tell the Open Code what you want, take a nap, and viola, your app is made. If you use a bunker frpm the Amber appm you can give your clanker permission to publish the app on your behalf. I don't feel comfortable telling people to raw dog their nsec into some AI interface. It's probably not a good idea. When you use the Amber App's NSEC Bunker, you can revoke access if your clanker goes rogue.

##### Awesome Dashboard And Stats
 If you upload an app, you can see how many people downloaded it on the dashboard. This is probably not a feature for everyone, but it's available for people who want to publish apps. It's neat to see how many downloads I have had on my apps. I didn't expect anyone to use them to be honest. I just decided I wanted to make my own shared grocery list and note app. There are other note apps on the zapstore, but I wanted the ability to link all of my notes to an app no matter if I am on my computer, laptop, or phone. I did not expect over 200 people to download the app.


###### Accept Tips

Like previously mentioned, Zaps are tips on the Internet. Anyone with a lightning address can receive tips paid with Bitcoin on the lightning Network. This is not required. Don't expect to get rich. It's an interesting proof of concepts though. 

We are kind 1 freaks. We sing and dance on the streets of the Internet. If you find our apps valuable, please consider sending value back by zapping our apps. Zaps are not about earning booku Bitcoin tips. They are about using sats to find signal in the noise. Anyone can leave a five star review, but it doesn't have any cost. Stars do not require skin in the game. Zaps signal value with sats. An app that wants more sats is probably better than an app that earns no sats. It's a nice way to see proof of valuable work. 

To send Zaps on the Zap store, you need a wallet that uses NWC. I use rizful.com. They are not a sponsor. 15,000 sats on a custodial service I intend to use to zap people is not in conflict with my threat model. Sovereign only people can use Get Alby, but let's make tips great again!


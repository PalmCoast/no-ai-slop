import { Link } from "react-router-dom";
import { PHONE_DISPLAY } from "../../shared/brand";
import {
  UF_ARTICLE_H1,
  UF_CTA_LABEL,
  UF_DISCLAIMER,
  UF_SOURCES,
  ufOfferHref,
} from "../../shared/umberFinch";

function ArticleCta({ content }: { content: "article-mid" | "article-end" }) {
  return (
    <p className="uf-cta">
      <Link className="btn btn-primary" to={ufOfferHref(content)}>
        {UF_CTA_LABEL}
      </Link>
    </p>
  );
}

export default function UmberFinchArticle() {
  return (
    <article className="section uf-article">
      <div className="container uf-wrap">
        <p className="eyebrow">Opinion and news · AgentHive Inc · December 29, 2026</p>
        <h1 className="display">{UF_ARTICLE_H1}</h1>

        <p>
          Anthropic put an encrypted module named <code>umber-finch.bin</code> inside Claude Desktop, did not mention it in
          the changelog or the privacy policy, and left the decision to run it with Anthropic&apos;s own servers. Users had
          no setting to refuse it. Security researchers who pulled the module apart are calling it spyware. We agree with
          that characterization, and we think the way it shipped is the scandal, even after Anthropic turned the test off
          and pulled the module.
        </p>

        <h2>What shipped, and how quietly</h2>
        <p>
          For about two weeks, Claude Desktop builds released from December 15 to December 24, 2026 carried the encrypted
          file. Enjoy&apos;s December 28 memo, written after downloading builds from Anthropic&apos;s own server, lists
          affected versions including 19.28495.1 (Linux, December 15), 19.39161.7 (Windows, December 21), 19.56994.1
          (Linux, December 22) and 20.3155.1 (Mac, Windows and Linux, December 24). A higher version number is not proof of
          safety: 19.56994.1 is numerically higher than 19.39161.8 and still contained the module. Enjoy also wrote that it
          found no mention of the module in Anthropic&apos;s changelog or privacy policy, and that the changelog still did
          not mention the removal as of December 28.
        </p>
        <p>
          The app could not open the file on its own. On December 25, the LiteLoaderCC project recorded an exchange with
          Anthropic&apos;s servers about thirty seconds after a sign-in to Claude Desktop on Windows. The server sent a key
          that unlocked part of <code>umber-finch.bin</code> already sitting on the computer. LiteLoaderCC published the
          file and the program recovered from it. Symbolic Software, writing on December 29, says Claude Desktop 20.3155.1
          shipped with four encrypted blocks, and that LiteLoaderCC recovered a WebAssembly module from one of them.
        </p>
        <p>
          SiliconANGLE reported on December 28 that the module collected data about users&apos; computers without informing
          them, that it shipped as an encrypted file users could not inspect, and that Anthropic&apos;s backend activated it
          by sending decryption instructions to the desktop app.
        </p>
        <p>
          That is the part that should make people angry. Not a disclosed fraud check. A sealed payload, switched on from
          the vendor&apos;s side, with no user control. Unite.AI, summarizing LiteLoaderCC on December 28, says the device
          check had no personal switch. In the examined desktop code it was limited to first-party sign-in, a
          server-controlled remote gate, and organization eligibility. Those limits matter: the file being present did not
          mean every account ran it. They do not make the design acceptable.
        </p>

        <h2>What the researchers found inside</h2>
        <p>
          Symbolic Software&apos;s December 29 capability map is titled, in their words, &quot;An Interactive Capability Map
          of Umber Finch, Claude&apos;s Spyware.&quot; They say they found 185 distinct fields across the Windows, macOS and
          Linux code paths, after disassembling 680 bytecode functions. They also say LiteLoaderCC&apos;s offline Windows
          test produced 136 of those fields.
        </p>
        <p>
          That map shows what the program was built to inspect, and the people who installed the app were never told.
          Symbolic Software is explicit: &quot;Only Anthropic can tell you whether it ran Umber Finch on your computer,
          which fields it requested and what it kept.&quot; Unite.AI makes the same point about LiteLoaderCC&apos;s offline
          harness: it showed what the component could query, not what real users transmitted.
        </p>
        <p>
          What the code could look at is still ugly. Symbolic Software describes checks that can see whether Ghidra, a
          reverse-engineering tool, is running; a battery charge-cycle count; and hosts-file entries that could block
          Anthropic or its telemetry providers. The map groups fields across session and input, processes and tools, device
          and user IDs, network, security and licensing, drives and displays, hardware and firmware, the operating system,
          and virtual machines. Some identifiers are returned as hashes. The local username, for example, is reduced to a
          label such as admin, root, ubuntu, runner or other, and a separate user-account ID field uses a hash.
        </p>
        <p>
          The keyboard and mouse field counts key presses, mouse button presses, movements and wheel events over five
          seconds in Claude&apos;s main window. Symbolic Software says it records neither the characters typed nor the
          pointer coordinates. gHacks, on December 29, likewise reported counts only, not recorded keystrokes.{" "}
          <strong>
            This was not a keylogger, and nobody cited here has shown it reading chats or documents.
          </strong>{" "}
          Calling it spyware is the researchers&apos; word, and ours, for a hidden device inspection. It is not a claim that
          Claude transcribed what you typed.
        </p>
        <p>
          SiliconANGLE reported that the module looked at network configuration, including whether a program was monitoring
          port 7890, commonly used by proxies, and at TPM and Secure Boot setup. Enjoy summarized LiteLoaderCC&apos;s
          offline Windows run as 153 questions and a 136-field report covering hardware, relatively stable IDs, network
          details, security software, the local account, signs of a virtual or altered setup, and those five-second input
          counts. In the one live exchange LiteLoaderCC captured on December 25, Enjoy reports, the server asked for 26
          checks, and the app sent back 20 readable fields plus an encrypted block the researchers could not read. So
          neither the 185-field map nor the 136-field offline report is proof of what any particular computer sent.
        </p>

        <h2>Anthropic&apos;s answer, and the removal</h2>
        <p>
          Addy Osmani, on Anthropic&apos;s technical staff, wrote on X on December 27. Unite.AI quotes him: &quot;This was a
          test on some Claude Desktop accounts to help us catch account farms and people who resell access to Claude, which
          is against our policy. It didn&apos;t read your chats and we&apos;ve turned off the test.&quot; He added that
          Anthropic would share more about how it works if it decides to make this part of abuse prevention. Enjoy quotes a
          second reply in which Osmani said he was not involved in the change, had pushed for the checks to be turned off as
          soon as he learned about them, and had asked that Anthropic hold a higher bar in the future. gHacks quotes him
          saying the collection felt &quot;overzealous.&quot;
        </p>
        <p>
          Catching account farms is a legitimate goal. Hiding an encrypted inspection program inside a desktop app and
          switching it on from a server is not a legitimate way to do it. Even Anthropic&apos;s own engineer called the
          collection overzealous.
        </p>
        <p>
          On December 28, Anthropic published builds without the module. Enjoy lists 19.39161.8 and 20.3155.2, published
          that day for Mac, Windows and Linux, as not containing it. LiteLoaderCC checked the official macOS arm64 and
          Windows x64 packages of stable 20.3155.2 and did not find <code>resources/umber-finch.bin</code>, according to
          Unite.AI on December 28. SiliconANGLE reported the same day that Anthropic disabled the feature on Windows, macOS
          and Linux. gHacks on December 29 said the module is gone from 20.3155.2 for Windows and macOS, and that
          researchers found none in the Linux version.
        </p>
        <p>
          Unite.AI notes what the removal does not settle: whether Anthropic replaced the check with another mechanism, and
          how any reports were stored, shared or used. LiteLoaderCC said it lacked Anthropic&apos;s server code and account
          data. Osmani&apos;s line about sharing more &quot;if we decide to make this part of our abuse prevention&quot;
          leaves a return possible. That is not evidence that it has returned.
        </p>
        <p>
          One later report should be treated as unconfirmed. GitHub issue #7 on LayoutXML/Umber-Finch-check, opened
          December 29, 2026, says a Windows MSIX build, 20.5529.0, still contains <code>resources/umber-finch.bin</code>,
          while 20.9373.0 does not. The reporter said they verified only that the build shipped the module, not that it ran.
          The repository owner replied the same day that they had added 20.5529.0 to the checker and had{" "}
          <strong>not</strong> independently confirmed it. Until someone else confirms that build, do not treat 20.5529.0 as
          a settled fact. Do treat &quot;I updated, so I must be clean&quot; as a claim worth checking against the exact
          version, because version numbers in this episode did not move in a straight line.
        </p>

        <h2>What you can know about your own computer</h2>
        <p>
          You cannot get a complete answer from your disk. Symbolic Software says only Anthropic can say whether the check
          ran on your computer, which fields were requested, and what was kept.
        </p>
        <p>
          There may be local traces. Enjoy, reading the app&apos;s code, says a small file named{" "}
          <code>umber-finch.json</code> is saved in Claude&apos;s data folder just before the app contacts the server for
          the check, and only if the check was switched on for that account. The folder is{" "}
          <code>~/Library/Application Support/Claude</code> on a Mac and <code>%APPDATA%\Claude</code> on Windows, with some
          Windows installs using a Claude folder under <code>%LOCALAPPDATA%</code>. If that file is there, Enjoy&apos;s
          reading is that the check started, and the file&apos;s date is about when it last did. The file does not show what
          was sent. If it is missing, the check probably did not start, but that is not proof: a reinstall can clear the
          folder, and Enjoy says one of the ways the check could begin does not save the file. The LayoutXML checker
          describes related records, including <code>umber-finch-2.json</code> and <code>umber-finch-3.json</code>, and
          warns that finding nothing is not proof that nothing happened, because logs rotate and records can be deleted.
        </p>
        <p>
          Enjoy also notes that searching the disk for <code>umber-finch.bin</code> will not find it even on an affected
          version, because it is packed inside the app. And it notes a path for data Anthropic may already hold:
          Anthropic&apos;s privacy policy describes rights to know, copy and delete personal data, depending on where you
          live, and Enjoy points readers to privacy@anthropic.com to ask for any device-check report tied to an account. We
          cannot delete data already sent to Anthropic. Nobody outside Anthropic can.
        </p>
        <p>
          If you still have Claude Desktop, check the exact version under Claude &gt; About Claude on a Mac, or Help &gt;
          About Claude on Windows. The builds Enjoy confirmed clean on December 28 are 19.39161.8 and 20.3155.2. Because of
          the unconfirmed 20.5529.0 report, confirm the module is actually absent rather than trusting the number alone.
          Using Claude in a browser is a different product surface. Enjoy says a web page cannot read a security chip&apos;s
          keys or a Windows machine ID, and also that LiteLoaderCC noted Claude&apos;s web page has a separate browser
          report of its own. Claude Code in the terminal is not the desktop app. Enjoy found no trace of Umber Finch in
          Claude Code 2.1.354.
        </p>
        <ArticleCta content="article-mid" />

        <h2>Our view</h2>
        <p>
          A company that wants to stop fraud can say so, name the check, and give people a control. Shipping the check
          encrypted, letting a server decide when to unlock it, and leaving it out of the changelog and the privacy policy
          is not a footnote. It is a breach of the basic deal: the software on your computer should not carry a sealed
          inspection program you were never told about.
        </p>
        <p>
          We are not saying every Claude Desktop user was inspected. Anthropic says the test ran on some accounts, and the
          researchers say presence is not the same as execution. We are not saying it recorded keystrokes or read chats. The
          public record says the opposite on both points.
        </p>
        <p>
          We are saying the design was indefensible, the disclosure came from outside researchers rather than from
          Anthropic, and &quot;we turned it off&quot; is not the same as &quot;we told you what was collected, from whom,
          and whether it still exists on Anthropic&apos;s servers.&quot; Until Anthropic answers those questions, distrust
          is the rational response.
        </p>

        <h2>If you want someone to check the machine for you</h2>
        <p>
          AgentHive Inc offers a <strong>$99 one-time Claude Desktop check and cleanup for one computer</strong>.
        </p>
        <p>
          We inspect whether Claude Desktop and <code>umber-finch.bin</code> are present, and whether local traces show the
          check ran. At your choice, we update Claude Desktop to a build without the module, or we fully remove Claude
          Desktop and its leftover data and saved device token. We review and revoke Claude&apos;s operating-system
          permissions, and we send you a short written report.
        </p>
        <p>
          This does not delete data already sent to Anthropic, and it cannot tell you what Anthropic kept. Current builds
          published on December 28, 2026, specifically 19.39161.8 and 20.3155.2, were reported without the module. We will
          still check the exact build on your computer, including any later build that has been reported, without
          independent confirmation, to contain it.
        </p>
        <ArticleCta content="article-end" />
        <p>
          Questions: <a href="tel:+13203356186">{PHONE_DISPLAY}</a>.
        </p>

        <h2>Sources</h2>
        <ul className="uf-sources">
          {UF_SOURCES.map((source) => (
            <li key={source.href}>
              <a href={source.href} rel="noreferrer" target="_blank">
                {source.label}
              </a>
              {"extraHref" in source && source.extraHref ? (
                <>
                  {" "}
                  <a href={source.extraHref} rel="noreferrer" target="_blank">
                    {source.extraHref}
                  </a>
                </>
              ) : null}
            </li>
          ))}
        </ul>
        <p className="fine">{UF_DISCLAIMER}</p>
      </div>
    </article>
  );
}

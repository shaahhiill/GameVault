import {Button} from '@astryxdesign/core/Button';
import {FaqList} from '@/components/ui/FaqList';
import {PageHeader} from '@/components/ui/PageHeader';
import {site} from '@/data/site';
import {pageMetadata} from '@/lib/metadata';
import styles from './page.module.css';

export const metadata = pageMetadata('Help', 'Answers about products, stores, warranties, returns and payment, and how to contact GameVault.', '/help/');

export default function HelpPage() {
  return (
    <article className="container page">
      <PageHeader title="Help" />
      <section className={styles.layout}>
        <FaqList />
        <section className={styles.contact}>
          <h2>Ask us something else</h2>
          <p>Email us, or call during store hours.</p>
          <Button label="Send an email" variant="primary" size="lg" width="100%" href={`mailto:${site.email}?subject=Question%20for%20GameVault`} />
          <Button label={`Call ${site.phone}`} size="lg" width="100%" href={`tel:${site.phone.replaceAll(' ', '')}`} />
        </section>
      </section>
    </article>
  );
}

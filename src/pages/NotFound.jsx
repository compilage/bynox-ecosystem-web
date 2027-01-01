import { Link } from 'react-router';
import { EmptySpot } from '../art/EmptySpot.jsx';
import { Page } from '../components/Page.jsx';
import { PageHeader } from '../components/PageHeader.jsx';

export default function NotFound() {
  return (
    <Page className="short">
      <PageHeader kicker="Error 404" art={<EmptySpot />} title="Page not found." lead="There is no page at this address. It may have moved, or the link may be mistyped.">
        <Link className="btn btn-primary btn-lg" to="/">Go to the home page</Link>
      </PageHeader>
    </Page>
  );
}

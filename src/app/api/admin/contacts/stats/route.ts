import { authOptions } from '@/lib/auth/config';
import { getDatabase } from '@/lib/db/connection';
import { getServerSession } from 'next-auth';
import { NextRequest, NextResponse } from 'next/server';

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

export async function GET(_request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (session.user.role !== 'Admin') {
      return NextResponse.json({ error: 'Unauthorized. Only Admin users can view contact statistics.' }, { status: 403 });
    }

    const db = await getDatabase();
    const contactFormsCollection = db.collection('main_contact_submissions');
    const contactFormLeadsCollection = db.collection('footer_contact_submissions');

    // Get current date and date from last month for comparison
    const now = new Date();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    // Total contacts from contact_forms
    const totalContactForms = await contactFormsCollection.countDocuments({});

    // Total contacts from contact_form_leads
    const totalContactFormLeads = await contactFormLeadsCollection.countDocuments({});

    // Combined total
    const totalContacts = totalContactForms + totalContactFormLeads;

    // Contacts by status from contact_forms
    const newContactForms = await contactFormsCollection.countDocuments({ status: 'new' });
    const inProgressContactForms = await contactFormsCollection.countDocuments({ status: 'in_progress' });
    const completedContactForms = await contactFormsCollection.countDocuments({ status: 'completed' });
    const archivedContactForms = await contactFormsCollection.countDocuments({ status: 'archived' });

    // Contacts by status from contact_form_leads
    const newContactFormLeads = await contactFormLeadsCollection.countDocuments({ status: 'new' });
    const inProgressContactFormLeads = await contactFormLeadsCollection.countDocuments({ status: 'in_progress' });
    const completedContactFormLeads = await contactFormLeadsCollection.countDocuments({ status: 'completed' });
    const archivedContactFormLeads = await contactFormLeadsCollection.countDocuments({ status: 'archived' });

    // Combined status counts
    const newContacts = newContactForms + newContactFormLeads;
    const inProgressContacts = inProgressContactForms + inProgressContactFormLeads;
    const completedContacts = completedContactForms + completedContactFormLeads;
    const archivedContacts = archivedContactForms + archivedContactFormLeads;

    // Calculate changes from last month
    const totalContactFormsLastMonth = await contactFormsCollection.countDocuments({
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const totalContactFormLeadsLastMonth = await contactFormLeadsCollection.countDocuments({
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const totalContactsLastMonth = totalContactFormsLastMonth + totalContactFormLeadsLastMonth;
    const totalContactsChange = totalContactsLastMonth > 0
      ? (((totalContacts - totalContactsLastMonth) / totalContactsLastMonth) * 100).toFixed(1)
      : '0.0';

    const newContactsLastMonth = await contactFormsCollection.countDocuments({
      status: 'new',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    }) + await contactFormLeadsCollection.countDocuments({
      status: 'new',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const newContactsChange = newContactsLastMonth > 0
      ? (((newContacts - newContactsLastMonth) / newContactsLastMonth) * 100).toFixed(1)
      : '0.0';

    const inProgressContactsLastMonth = await contactFormsCollection.countDocuments({
      status: 'in_progress',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    }) + await contactFormLeadsCollection.countDocuments({
      status: 'in_progress',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const inProgressContactsChange = inProgressContactsLastMonth > 0
      ? (((inProgressContacts - inProgressContactsLastMonth) / inProgressContactsLastMonth) * 100).toFixed(1)
      : '0.0';

    const completedContactsLastMonth = await contactFormsCollection.countDocuments({
      status: 'completed',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    }) + await contactFormLeadsCollection.countDocuments({
      status: 'completed',
      createdAt: { $gte: lastMonth, $lt: thisMonth }
    });
    const completedContactsChange = completedContactsLastMonth > 0
      ? (((completedContacts - completedContactsLastMonth) / completedContactsLastMonth) * 100).toFixed(1)
      : '0.0';

    const stats = {
      totalContacts: {
        value: formatNumber(totalContacts),
        change: totalContactsChange,
        changeType: parseFloat(totalContactsChange) >= 0 ? 'positive' : 'negative'
      },
      totalContactForms: {
        value: formatNumber(totalContactForms),
        change: '0.0',
        changeType: 'positive' as const
      },
      totalContactFormLeads: {
        value: formatNumber(totalContactFormLeads),
        change: '0.0',
        changeType: 'positive' as const
      },
      newContacts: {
        value: formatNumber(newContacts),
        change: newContactsChange,
        changeType: parseFloat(newContactsChange) >= 0 ? 'positive' : 'negative'
      },
      inProgressContacts: {
        value: formatNumber(inProgressContacts),
        change: inProgressContactsChange,
        changeType: parseFloat(inProgressContactsChange) >= 0 ? 'positive' : 'negative'
      },
      completedContacts: {
        value: formatNumber(completedContacts),
        change: completedContactsChange,
        changeType: parseFloat(completedContactsChange) >= 0 ? 'positive' : 'negative'
      },
      archivedContacts: {
        value: formatNumber(archivedContacts),
        change: '0.0',
        changeType: 'positive' as const
      }
    };

    return NextResponse.json({
      success: true,
      stats
    });

  } catch (error) {
    console.error('Error fetching contact statistics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch contact statistics' },
      { status: 500 }
    );
  }
}


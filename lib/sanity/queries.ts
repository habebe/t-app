// ── Funds ────────────────────────────────────────────────────────────────────

export const activeFundsQuery = `*[_type == "fund" && is_active == true] | order(sort_order asc) {
  _id,
  title,
  slug,
  description,
  is_active,
  sort_order
}`;

// ── Giving Settings ───────────────────────────────────────────────────────────

export const givingSettingsQuery = `*[_type == "givingSettings"][0] {
  _id,
  zelle_handle,
  cashapp_handle,
  venmo_handle,
  paypal_link,
  check_payable_to,
  mailing_address,
  default_suggested_amounts,
  giving_note
}`;

// ── Campaigns ─────────────────────────────────────────────────────────────────

export const activeCampaignsQuery = `*[_type == "campaign" && status in ["active", "completed"]] | order(is_featured desc, start_date desc) {
  _id,
  title,
  slug,
  goal_amount,
  current_amount,
  donor_count,
  start_date,
  end_date,
  status,
  is_featured,
  suggested_amounts,
  "image": image { "asset": asset -> { url }, hotspot },
  "fund": fund -> { _id, title, slug }
}`;

export const featuredCampaignQuery = `*[_type == "campaign" && status == "active" && is_featured == true][0] {
  _id,
  title,
  slug,
  goal_amount,
  current_amount,
  donor_count,
  end_date,
  status,
  "image": image { "asset": asset -> { url }, hotspot }
}`;

export const campaignBySlugQuery = `*[_type == "campaign" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  description,
  goal_amount,
  current_amount,
  donor_count,
  start_date,
  end_date,
  status,
  is_featured,
  suggested_amounts,
  payment_note,
  "image": image { "asset": asset -> { url }, hotspot },
  "fund": fund -> { _id, title, slug }
}`;

// ── Events ────────────────────────────────────────────────────────────────────

export const allEventsQuery = `*[_type == "event"] | order(start_date asc) {
  _id,
  title,
  slug,
  start_date,
  end_date,
  all_day,
  category,
  fasting_level,
  location,
  featured,
  recurring,
  "image": image { "asset": asset -> { url }, hotspot }
}`;

export const eventBySlugQuery = `*[_type == "event" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  start_date,
  end_date,
  all_day,
  category,
  fasting_level,
  location,
  featured,
  recurring,
  description,
  "image": image { "asset": asset -> { url }, hotspot }
}`;

export const upcomingEventsQuery = `*[_type == "event" && start_date >= $now] | order(start_date asc) [0..4] {
  _id,
  title,
  slug,
  start_date,
  end_date,
  all_day,
  category,
  fasting_level,
  location
}`;

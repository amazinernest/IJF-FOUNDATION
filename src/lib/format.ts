const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });

/** ₦25,000 */
export const formatNaira = (value: number) => naira.format(value).replace('NGN', '₦').replace(/\s/g, '');

export const formatNumber = (value: number) => new Intl.NumberFormat('en-NG').format(value);

export const percent = (raised: number, goal: number) => (goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0);

export const cx = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ');

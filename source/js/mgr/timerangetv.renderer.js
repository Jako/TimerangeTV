/**
 * Output Renderer for TimerangeTV
 *
 * @package timerangetv
 * @subpackage output renderer
 * @return {string}
 */

TimerangeTV.Renderer = function (value) {
    if (!value.length) {
        return '';
    }

    // The TV saves times without a date, so they have to be parsed like the time fields do it
    var parser = new Ext.form.TimeField({
            format: MODx.config['manager_time_format'],
            altFormats: Ext.form.TimeField.prototype.altFormats + '|H:i:s|g:i:s a|g:i:s A|H.i'
        }),
        parse = function (time) {
            // Only values with a year are parsed with new Date, it would misread other time values
            var date = parser.parseDate(time) || (/\d{4}-/.test(time) && new Date(time));
            return (date && date.getTime()) ? date : false;
        },
        data = value.split('||'),
        start = (data[0]) ? parse(data[0]) : false,
        end = (data[1]) ? parse(data[1]) : false,
        format = MODx.config['timerangetv.time_format'] || MODx.config['manager_time_format'],
        separator = MODx.config['timerangetv.separator'] || '&thinsp;-&thinsp;',
        result = '';

    if (start) {
        if (end) {
            if (start.getTime() !== end.getTime()) {
                result = Ext.util.Format.date(start, format) + separator + Ext.util.Format.date(end, format);
            } else {
                result = Ext.util.Format.date(start, format);
            }
        } else {
            result = Ext.util.Format.date(start, format);
        }
    }
    return result;
};

const get_pagination_metadata = query => {
    if (query?.is_paginated == '0') {
        return { page: 1, limit: null, offset: 0 };
    }
    const page = parseInt(query.page, 10) || 1;
    const limit = parseInt(query.limit, 10) || 10;
    const offset = (page - 1) * limit;
    return { page, limit, offset };
};

const get_pagination_response = (data, page, limit) => {
    const per_page = limit ? Math.ceil(data.count / limit) : null;
    return {
        page_data: data.rows,
        page_information: {
            total_data: data.count,
            last_page: per_page,
            current_page: page,
            previous_page: 0 + (page - 1) ? 0 + (page - 1) : null,
            next_page: page < per_page && data.rows.length >= limit ? page + 1 : null
        }
    };
};

const pagination_next_id_metadata = query => {
    const limit = Number(query.limit) || 10;
    const next_id = Number(query.next_id) || 0;
    return { limit, next_id };
};

const pagination_next_id_response = (data, limit, sort = 'ASC', total_count = null, unread_count = null) => {
    let next_id;
    if (sort == 'DESC') {
        next_id = data.length > 0 ? Number(data[data.length - 1].id) - 1 : null;
    } else {
        next_id = data.length > 0 ? Number(data[data.length - 1].id) + 1 : null;
    }
    next_id = data.length < limit ? null : next_id;
    return {
        page_data: data,
        page_information: {
            limit: limit,
            next_id: next_id,
            ...(total_count && { total_count: total_count }),
            ...(unread_count && { unread_count: unread_count })
        }
    };
};

export { get_pagination_metadata, get_pagination_response, pagination_next_id_metadata, pagination_next_id_response };

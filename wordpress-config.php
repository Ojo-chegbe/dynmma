<?php
/**
 * WordPress Headless CMS Configuration for THEEDYMMA BRAND
 * Add this to your theme's functions.php or create as a plugin
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Register Custom Post Types
 */
function theedymma_register_post_types() {
    
    // Courses Post Type
    register_post_type('courses', array(
        'labels' => array(
            'name' => 'Courses',
            'singular_name' => 'Course',
            'add_new' => 'Add New Course',
            'add_new_item' => 'Add New Course',
            'edit_item' => 'Edit Course',
            'new_item' => 'New Course',
            'view_item' => 'View Course',
            'search_items' => 'Search Courses',
            'not_found' => 'No courses found',
            'not_found_in_trash' => 'No courses found in trash'
        ),
        'public' => true,
        'has_archive' => true,
        'show_in_rest' => true, // Enable REST API
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'menu_icon' => 'dashicons-welcome-learn-more',
        'rewrite' => array('slug' => 'courses')
    ));
    
    // Services Post Type
    register_post_type('services', array(
        'labels' => array(
            'name' => 'Services',
            'singular_name' => 'Service',
            'add_new' => 'Add New Service',
            'add_new_item' => 'Add New Service',
            'edit_item' => 'Edit Service',
            'new_item' => 'New Service',
            'view_item' => 'View Service',
            'search_items' => 'Search Services',
            'not_found' => 'No services found',
            'not_found_in_trash' => 'No services found in trash'
        ),
        'public' => true,
        'has_archive' => true,
        'show_in_rest' => true,
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
        'menu_icon' => 'dashicons-admin-tools',
        'rewrite' => array('slug' => 'services')
    ));
    
    // Testimonials Post Type
    register_post_type('testimonials', array(
        'labels' => array(
            'name' => 'Testimonials',
            'singular_name' => 'Testimonial',
            'add_new' => 'Add New Testimonial',
            'add_new_item' => 'Add New Testimonial',
            'edit_item' => 'Edit Testimonial',
            'new_item' => 'New Testimonial',
            'view_item' => 'View Testimonial',
            'search_items' => 'Search Testimonials',
            'not_found' => 'No testimonials found',
            'not_found_in_trash' => 'No testimonials found in trash'
        ),
        'public' => true,
        'has_archive' => true,
        'show_in_rest' => true,
        'supports' => array('title', 'editor', 'thumbnail'),
        'menu_icon' => 'dashicons-format-quote',
        'rewrite' => array('slug' => 'testimonials')
    ));
    
    // FAQ Post Type
    register_post_type('faq', array(
        'labels' => array(
            'name' => 'FAQs',
            'singular_name' => 'FAQ',
            'add_new' => 'Add New FAQ',
            'add_new_item' => 'Add New FAQ',
            'edit_item' => 'Edit FAQ',
            'new_item' => 'New FAQ',
            'view_item' => 'View FAQ',
            'search_items' => 'Search FAQs',
            'not_found' => 'No FAQs found',
            'not_found_in_trash' => 'No FAQs found in trash'
        ),
        'public' => true,
        'has_archive' => true,
        'show_in_rest' => true,
        'supports' => array('title', 'editor'),
        'menu_icon' => 'dashicons-format-chat',
        'rewrite' => array('slug' => 'faq')
    ));
}
add_action('init', 'theedymma_register_post_types');

/**
 * Add Custom Fields to REST API
 */
function theedymma_add_custom_fields_to_api() {
    // Add featured image URL to all post types
    register_rest_field(array('post', 'page', 'courses', 'services', 'testimonials', 'faq'), 'featured_image_url', array(
        'get_callback' => function($object) {
            if ($object['featured_media']) {
                $img = wp_get_attachment_image_src($object['featured_media'], 'full');
                return $img[0];
            }
            return false;
        },
        'schema' => null,
    ));
    
    // Add excerpt to all post types
    register_rest_field(array('post', 'page', 'courses', 'services', 'testimonials', 'faq'), 'excerpt_rendered', array(
        'get_callback' => function($object) {
            return get_the_excerpt($object['id']);
        },
        'schema' => null,
    ));
}
add_action('rest_api_init', 'theedymma_add_custom_fields_to_api');

/**
 * Enable CORS for React app
 */
function theedymma_enable_cors() {
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
}
add_action('init', 'theedymma_enable_cors');

/**
 * Customize REST API responses
 */
function theedymma_customize_rest_api() {
    // Remove unnecessary fields from API responses
    remove_filter('rest_prepare_post', 'rest_prepare_post');
    remove_filter('rest_prepare_page', 'rest_prepare_page');
}
add_action('rest_api_init', 'theedymma_customize_rest_api');

/**
 * Add custom meta fields for courses
 */
function theedymma_add_course_meta() {
    add_meta_box('course_details', 'Course Details', 'theedymma_course_meta_callback', 'courses', 'normal', 'high');
}
add_action('add_meta_boxes', 'theedymma_add_course_meta');

function theedymma_course_meta_callback($post) {
    wp_nonce_field('theedymma_course_meta', 'theedymma_course_meta_nonce');
    
    $duration = get_post_meta($post->ID, '_course_duration', true);
    $level = get_post_meta($post->ID, '_course_level', true);
    $price = get_post_meta($post->ID, '_course_price', true);
    
    echo '<table class="form-table">';
    echo '<tr><th><label for="course_duration">Duration</label></th>';
    echo '<td><input type="text" id="course_duration" name="course_duration" value="' . esc_attr($duration) . '" class="regular-text" /></td></tr>';
    echo '<tr><th><label for="course_level">Level</label></th>';
    echo '<td><select id="course_level" name="course_level">';
    echo '<option value="Beginner" ' . selected($level, 'Beginner', false) . '>Beginner</option>';
    echo '<option value="Intermediate" ' . selected($level, 'Intermediate', false) . '>Intermediate</option>';
    echo '<option value="Advanced" ' . selected($level, 'Advanced', false) . '>Advanced</option>';
    echo '</select></td></tr>';
    echo '<tr><th><label for="course_price">Price</label></th>';
    echo '<td><input type="text" id="course_price" name="course_price" value="' . esc_attr($price) . '" class="regular-text" /></td></tr>';
    echo '</table>';
}

function theedymma_save_course_meta($post_id) {
    if (!isset($_POST['theedymma_course_meta_nonce']) || !wp_verify_nonce($_POST['theedymma_course_meta_nonce'], 'theedymma_course_meta')) {
        return;
    }
    
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }
    
    if (isset($_POST['course_duration'])) {
        update_post_meta($post_id, '_course_duration', sanitize_text_field($_POST['course_duration']));
    }
    if (isset($_POST['course_level'])) {
        update_post_meta($post_id, '_course_level', sanitize_text_field($_POST['course_level']));
    }
    if (isset($_POST['course_price'])) {
        update_post_meta($post_id, '_course_price', sanitize_text_field($_POST['course_price']));
    }
}
add_action('save_post', 'theedymma_save_course_meta');

/**
 * Add custom meta to REST API for courses
 */
function theedymma_add_course_meta_to_api() {
    register_rest_field('courses', 'course_meta', array(
        'get_callback' => function($object) {
            return array(
                'duration' => get_post_meta($object['id'], '_course_duration', true),
                'level' => get_post_meta($object['id'], '_course_level', true),
                'price' => get_post_meta($object['id'], '_course_price', true)
            );
        },
        'schema' => null,
    ));
}
add_action('rest_api_init', 'theedymma_add_course_meta_to_api');

/**
 * Generic editable JSON fields for React sections.
 * Add JSON such as:
 * {
 *   "tagline": "Master the world's biggest manufacturing hub",
 *   "features": ["Supplier verification", "Safe payments"],
 *   "modules": [{"title": "Intro", "duration": "1 hour", "lessons": ["Overview"]}]
 * }
 */
function theedymma_add_content_fields_meta() {
    foreach (array('post', 'page', 'courses', 'services', 'testimonials', 'faq') as $screen) {
        add_meta_box('theedymma_content_fields', 'React Website Fields', 'theedymma_content_fields_callback', $screen, 'normal', 'default');
    }
}
add_action('add_meta_boxes', 'theedymma_add_content_fields_meta');

function theedymma_content_fields_callback($post) {
    wp_nonce_field('theedymma_content_fields', 'theedymma_content_fields_nonce');
    $fields = get_post_meta($post->ID, '_theedymma_site_fields', true);
    echo '<p>Optional JSON fields used by the React website for cards, CTAs, lists, prices, categories, and page sections.</p>';
    echo '<textarea name="theedymma_site_fields" rows="12" style="width:100%;font-family:monospace;">' . esc_textarea($fields) . '</textarea>';
}

function theedymma_save_content_fields($post_id) {
    if (!isset($_POST['theedymma_content_fields_nonce']) || !wp_verify_nonce($_POST['theedymma_content_fields_nonce'], 'theedymma_content_fields')) {
        return;
    }
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }
    if (isset($_POST['theedymma_site_fields'])) {
        $raw = wp_unslash($_POST['theedymma_site_fields']);
        json_decode($raw, true);
        if (json_last_error() === JSON_ERROR_NONE || trim($raw) === '') {
            update_post_meta($post_id, '_theedymma_site_fields', $raw);
        }
    }
}
add_action('save_post', 'theedymma_save_content_fields');

function theedymma_add_site_fields_to_api() {
    register_rest_field(array('post', 'page', 'courses', 'services', 'testimonials', 'faq'), 'site_fields', array(
        'get_callback' => function($object) {
            $raw = get_post_meta($object['id'], '_theedymma_site_fields', true);
            $decoded = json_decode($raw, true);
            return is_array($decoded) ? $decoded : array();
        },
        'schema' => null,
    ));
}
add_action('rest_api_init', 'theedymma_add_site_fields_to_api');

/**
 * Global site settings for header, footer, contact links, navigation, and page copy.
 */
function theedymma_register_settings_page() {
    add_options_page('TheeDymma Site Settings', 'TheeDymma Site', 'manage_options', 'theedymma-site-settings', 'theedymma_settings_page');
}
add_action('admin_menu', 'theedymma_register_settings_page');

function theedymma_settings_page() {
    if (isset($_POST['theedymma_settings_nonce']) && wp_verify_nonce($_POST['theedymma_settings_nonce'], 'theedymma_settings')) {
        update_option('theedymma_site_settings', wp_unslash($_POST['theedymma_site_settings']));
        echo '<div class="updated"><p>Settings saved.</p></div>';
    }
    $settings = get_option('theedymma_site_settings', '{}');
    echo '<div class="wrap"><h1>TheeDymma Site Settings</h1>';
    echo '<p>JSON used by the React website for brand name, contact links, navigation, footer, and page-level overrides.</p>';
    echo '<form method="post">';
    wp_nonce_field('theedymma_settings', 'theedymma_settings_nonce');
    echo '<textarea name="theedymma_site_settings" rows="22" style="width:100%;font-family:monospace;">' . esc_textarea($settings) . '</textarea>';
    submit_button('Save Settings');
    echo '</form></div>';
}

function theedymma_register_settings_endpoint() {
    register_rest_route('theedymma/v1', '/site-settings', array(
        'methods' => 'GET',
        'callback' => function() {
            $raw = get_option('theedymma_site_settings', '{}');
            $decoded = json_decode($raw, true);
            return is_array($decoded) ? $decoded : array();
        },
        'permission_callback' => '__return_true',
    ));
}
add_action('rest_api_init', 'theedymma_register_settings_endpoint');

/**
 * Disable WordPress frontend (optional - for pure headless setup)
 */
function theedymma_disable_frontend() {
    if (!is_admin() && !wp_doing_ajax()) {
        wp_redirect(home_url('/wp-admin/'));
        exit;
    }
}
// Uncomment the next line if you want to disable WordPress frontend completely
// add_action('template_redirect', 'theedymma_disable_frontend');
?>

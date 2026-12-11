from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

ROOT = Path(__file__).parent

st.set_page_config(
    page_title="Joshua Tumaini — Journal & Stories",
    page_icon="assets/favicon.svg",
    layout="wide",
    initial_sidebar_state="collapsed",
)

def load_site() -> str:
    """Load the existing static blog and inline its CSS/JS for the Streamlit iframe."""
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "css" / "style.css").read_text(encoding="utf-8")
    js = (ROOT / "js" / "app.js").read_text(encoding="utf-8")

    html = html.replace(
        '<link rel="stylesheet" href="css/style.css">',
        f"<style>\n{css}\n</style>",
    )
    html = html.replace(
        '<script src="js/app.js" defer></script>',
        f"<script>\n{js}\n</script>",
    )
    # The favicon is not needed inside the embedded page.
    html = html.replace(
        '<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">',
        "",
    )
    return html

st.markdown(
    """
    <style>
      header[data-testid="stHeader"], footer {visibility: hidden;}
      .block-container {padding-top: 0; padding-bottom: 0; max-width: 100%;}
      [data-testid="stAppViewContainer"] {background: #f6f5f0;}
    </style>
    """,
    unsafe_allow_html=True,
)

components.html(load_site(), height=2600, scrolling=True)

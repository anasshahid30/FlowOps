from app.routers.customers import router as customers_router
from app.routers.services import router as services_router
from app.routers.bookings import router as bookings_router
from app.routers.employees import router as employees_router
from app.routers.tasks import router as tasks_router
from app.routers.payments import router as payments_router
from app.routers.reviews import router as reviews_router
from app.routers.dashboard import router as dashboard_router

__all__ = [
    "customers_router",
    "services_router",
    "bookings_router",
    "employees_router",
    "tasks_router",
    "payments_router",
    "reviews_router",
    "dashboard_router",
]
